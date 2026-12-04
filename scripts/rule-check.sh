#!/usr/bin/env bash
# rule-check.sh: fast checks on one edited file (CLAUDE.md hard rules 3, 4, 5 and 6).
#
# Usage:
#   As a Claude Code PostToolUse hook (Edit|Write): reads the hook JSON on stdin.
#   By hand: scripts/rule-check.sh <path-to-file>
#
# Exit codes:
#   0  no rule broken
#   2  a rule is broken; the message on stderr is shown to the agent
#
# Checks:
#   1. Protected paths (rule 4) and locale files (rule 3) are not edited
#      unless the path is listed in .claude/rule-check-allow for the current brief.
#   2. .env files and secrets/ are never written (rule 5).
#   3. Added lines do not contain secret-like values (rule 5).
#   4. Added lines in awsp-website/src do not contain new hex colours,
#      except in the global stylesheets (rule 6). Existing lines are ignored.

set -u

ROOT="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null || pwd)}"
cd "$ROOT" || exit 0

# ---------- 1. Find the edited file ----------
FILE=""
if [ "$#" -ge 1 ]; then
  FILE="$1"
else
  INPUT="$(cat)"
  if command -v jq >/dev/null 2>&1; then
    FILE="$(printf '%s' "$INPUT" | jq -r '.tool_input.file_path // .tool_input.path // empty' 2>/dev/null)"
  elif command -v python3 >/dev/null 2>&1; then
    FILE="$(printf '%s' "$INPUT" | python3 -c 'import json,sys
try:
    d=json.load(sys.stdin).get("tool_input",{})
    print(d.get("file_path") or d.get("path") or "")
except Exception:
    print("")' 2>/dev/null)"
  else
    FILE="$(printf '%s' "$INPUT" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1)"
  fi
fi

[ -z "$FILE" ] && exit 0

# Repository-relative path.
case "$FILE" in
  "$ROOT"/*) REL="${FILE#"$ROOT"/}" ;;
  /*)        exit 0 ;;   # outside the repository: not our concern
  *)         REL="${FILE#./}" ;;
esac

FAIL=0
fail() {
  echo "RULE-CHECK BLOCKED: $1" >&2
  FAIL=1
}

# ---------- 2. Brief allow-list ----------
# .claude/rule-check-allow lists path prefixes that the current approved brief
# allows. One per line; '#' starts a comment. Reviewed in every pull request.
is_allowed() {
  local path="$1" line
  [ -f .claude/rule-check-allow ] || return 1
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%%#*}"
    line="$(printf '%s' "$line" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')"
    [ -z "$line" ] && continue
    case "$path" in "$line"*) return 0 ;; esac
  done < .claude/rule-check-allow
  return 1
}

# ---------- 3. Secrets paths (rule 5, never allowed) ----------
BASENAME="$(basename "$REL")"
case "$BASENAME" in
  .env|.env.*) fail "$REL is an environment file. Secrets are never read, written or committed (rule 5)." ;;
esac
case "$REL" in
  secrets/*|*/secrets/*) fail "$REL is under secrets/. This area is denied (rule 5)." ;;
esac

# ---------- 4. Protected areas (rule 4) and locale files (rule 3) ----------
PROTECTED_PREFIXES=(
  "awsp-website/src/data/|CMS JSON content data and Taskforce profile data (rule 4)"
  "awsp-website/src/app/admin/|/admin logic (rule 4)"
  "awsp-website/src/app/[locale]/admin/|/admin logic (rule 4)"
  "awsp-website/src/app/api/admin/|/admin API logic (rule 4)"
  "awsp-website/src/components/Admin/|/admin components (rule 4)"
  "awsp-website/src/app/api/auth/|auth configuration (rule 4)"
  "awsp-website/src/lib/auth.ts|auth configuration (rule 4)"
  "awsp-website/src/proxy.ts|auth middleware (rule 4)"
  "awsp-website/public/locales/|locale wording files (rule 3)"
)
for entry in "${PROTECTED_PREFIXES[@]}"; do
  prefix="${entry%%|*}"
  label="${entry#*|}"
  case "$REL" in
    "$prefix"*)
      if ! is_allowed "$REL"; then
        fail "$REL is a protected area: $label. Edit it only if the approved brief allows it, and list the path in .claude/rule-check-allow. Revert this change now."
      fi
      ;;
  esac
done

# ---------- 5. Added lines ----------
# Lines added compared with the last commit. For a new (untracked) file, every line.
added_lines() {
  if [ ! -f "$REL" ]; then
    return 0
  fi
  if git ls-files --error-unmatch -- "$REL" >/dev/null 2>&1; then
    git diff -U0 --no-color HEAD -- "$REL" | grep -E '^\+' | grep -vE '^\+\+\+ ' | sed 's/^+//'
  else
    cat -- "$REL"
  fi
}
ADDED="$(added_lines)"

if [ -n "$ADDED" ]; then
  # 5a. Secret-like values (rule 5). Names only are fine; assignments with values are not.
  SECRET_HITS="$(printf '%s\n' "$ADDED" | grep -nE \
    -e '-----BEGIN [A-Z ]*PRIVATE KEY-----' \
    -e '(^|[^A-Za-z0-9_])(NEXTAUTH_SECRET|ADMIN_PASSWORD|ADMIN_USERNAME|RESEND_API_KEY|[A-Z0-9_]*(SECRET|TOKEN|PASSWORD|API_KEY))[[:space:]]*=[[:space:]]*["'"'"']?[^[:space:]"'"'"'$]{6,}' \
    -e '(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}' \
    -e 'sk-[A-Za-z0-9]{20,}' \
    -e '(^|[^A-Za-z0-9])re_[A-Za-z0-9]{20,}' \
    | head -n 5)"
  if [ -n "$SECRET_HITS" ]; then
    fail "$REL has added content that looks like a secret value (rule 5). Remove it. Use process.env with the variable name only."
  fi

  # 5b. New hex colours outside the global stylesheets (rule 6).
  case "$REL" in
    awsp-website/src/app/globals.css|awsp-website/src/styles/tokens.css) ;;
    awsp-website/src/*)
      case "$REL" in
        *.ts|*.tsx|*.js|*.jsx|*.mjs|*.css|*.scss)
          HEX_HITS="$(printf '%s\n' "$ADDED" | grep -nE '(^|[^&0-9A-Za-z_])#([0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{3})([^0-9A-Za-z_]|$)' | head -n 5)"
          if [ -n "$HEX_HITS" ]; then
            fail "$REL adds a hard-coded hex colour (rule 6). Use a design token from awsp-website/src/app/globals.css, e.g. var(--token-name). Added line(s):
$HEX_HITS"
          fi
          ;;
      esac
      ;;
  esac
fi

[ "$FAIL" -eq 0 ] && exit 0
exit 2
