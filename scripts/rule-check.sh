#!/usr/bin/env bash
# rule-check.sh: fast checks on one edited file (CLAUDE.md hard rules 3, 4, 5 and 6).
#
# Usage:
#   As a Claude Code PostToolUse hook (Edit|Write|MultiEdit|NotebookEdit):
#     reads the hook JSON on stdin.
#   By hand: scripts/rule-check.sh <path-to-file>
#
# Exit codes:
#   0  no rule broken
#   2  a rule is broken; the message on stderr is shown to the agent
#
# This is a guardrail, not a hard control. It runs after the edit (the agent
# is told to revert) and it does not see changes made through Bash.
#
# Checks:
#   1. Protected paths (rule 4) and locale files (rule 3) are not edited
#      unless the path is listed in .claude/rule-check-allow for the current brief.
#   2. .env files and secrets/ are never written (rule 5).
#   3. Added lines do not contain secret-like literal values (rule 5).
#   4. Added lines in awsp-website/src do not introduce hex colours that are
#      new to the file, except in the global stylesheets (rule 6).
#      Existing colours, including on edited lines, are ignored.

set -u

# Case-insensitive matching below needs bash 4 or later. Block rather than
# skip the checks on an older bash (for example macOS's default 3.2).
if [ "${BASH_VERSINFO[0]:-0}" -lt 4 ]; then
  echo "RULE-CHECK BLOCKED: bash 4 or later is required (found ${BASH_VERSION:-unknown}). Install a newer bash and retry." >&2
  exit 2
fi

ROOT="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null || pwd)}"
cd "$ROOT" || exit 0
ROOT="$(pwd -P)"

# ---------- 1. Find the edited file ----------
FILE=""
if [ "$#" -ge 1 ]; then
  FILE="$1"
else
  INPUT="$(cat)"
  if command -v jq >/dev/null 2>&1; then
    FILE="$(printf '%s' "$INPUT" | jq -r '.tool_input.file_path // .tool_input.notebook_path // .tool_input.path // empty' 2>/dev/null)"
  elif command -v python3 >/dev/null 2>&1; then
    FILE="$(printf '%s' "$INPUT" | python3 -c 'import json,sys
try:
    d=json.load(sys.stdin).get("tool_input",{})
    print(d.get("file_path") or d.get("notebook_path") or d.get("path") or "")
except Exception:
    print("")' 2>/dev/null)"
  else
    FILE="$(printf '%s' "$INPUT" | sed -n 's/.*"\(file_path\|notebook_path\)"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\2/p' | head -n1)"
  fi
fi

[ -z "$FILE" ] && exit 0

# Normalise: resolve ".", "..", duplicate slashes and symlinks so that
# variants of a protected path cannot skip the checks.
case "$FILE" in /*) ;; *) FILE="$ROOT/$FILE" ;; esac
if command -v realpath >/dev/null 2>&1; then
  FILE="$(realpath -m -- "$FILE" 2>/dev/null || printf '%s' "$FILE")"
elif command -v python3 >/dev/null 2>&1; then
  FILE="$(python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$FILE" 2>/dev/null || printf '%s' "$FILE")"
fi

# Repository-relative path.
case "$FILE" in
  "$ROOT"/*) REL="${FILE#"$ROOT"/}" ;;
  *)         exit 0 ;;   # outside the repository: not our concern
esac
# Lower-case copy for matching, so a path in different letter case cannot skip
# the checks on a case-insensitive file system (Brief 000d, SEC-06).
REL_LC="${REL,,}"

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
    case "${path,,}" in "${line,,}"*) return 0 ;; esac
  done < .claude/rule-check-allow
  return 1
}

# ---------- 3. Secrets paths (rule 5, never allowed) ----------
BASENAME="$(basename "$REL_LC")"
case "$BASENAME" in
  .env|.env.*) fail "$REL is an environment file. Secrets are never read, written or committed (rule 5)." ;;
esac
case "$REL_LC" in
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
  "awsp-website/src/lib/auth-lockout.ts|auth configuration (rule 4)"
  "awsp-website/src/proxy.|auth middleware (rule 4)"
  "awsp-website/proxy.|auth middleware (rule 4)"
  "awsp-website/src/middleware.|auth middleware (rule 4)"
  "awsp-website/middleware.|auth middleware (rule 4)"
  "awsp-website/public/locales/|locale wording files (rule 3)"
  "vercel.json|deployment configuration (rule 4)"
  "awsp-website/vercel.json|deployment configuration (rule 4)"
  "awsp-website/next.config.|build configuration (rule 4)"
)
for entry in "${PROTECTED_PREFIXES[@]}"; do
  prefix="${entry%%|*}"
  label="${entry#*|}"
  case "$REL_LC" in
    "${prefix,,}"*)
      if ! is_allowed "$REL"; then
        fail "$REL is a protected area: $label. Edit it only if the approved brief allows it, and list the path in .claude/rule-check-allow. Revert this change now."
      fi
      ;;
  esac
done

# ---------- 5. Added and removed lines ----------
# Compared with the last commit. For a new (untracked) file, every line is added.
ADDED=""
REMOVED=""
if [ -f "$REL" ]; then
  if git ls-files --error-unmatch -- "$REL" >/dev/null 2>&1; then
    DIFF="$(git diff -U0 --no-color HEAD -- "$REL")"
    ADDED="$(printf '%s\n' "$DIFF" | grep -E '^\+' | grep -vE '^\+\+\+ ' | sed 's/^+//')"
    REMOVED="$(printf '%s\n' "$DIFF" | grep -E '^-' | grep -vE '^--- ' | sed 's/^-//')"
  else
    ADDED="$(cat -- "$REL")"
  fi
fi

if [ -n "$ADDED" ]; then
  # 5a. Secret-like literal values (rule 5). Names and process.env reads are fine.
  SECRET_HITS="$(printf '%s\n' "$ADDED" | grep -niE \
    -e '-----BEGIN [A-Z ]*PRIVATE KEY-----' \
    -e '[A-Za-z0-9_]*(secret|token|passw(or)?d|api_?key)[A-Za-z0-9_]*["'"'"']?[[:space:]]*[:=][[:space:]]*["'"'"'`][^"'"'"'`$[:space:]]{6,}["'"'"'`]' \
    -e '^[[:space:]]*(export[[:space:]]+)?[A-Z0-9_]*(SECRET|TOKEN|PASSWORD|API_KEY)[A-Z0-9_]*=[^[:space:]"'"'"'$]{6,}' \
    -e '(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}' \
    -e 'sk-[A-Za-z0-9]{20,}' \
    -e '(^|[^A-Za-z0-9])re_[A-Za-z0-9]{20,}' \
    | head -n 5)"
  if [ -n "$SECRET_HITS" ]; then
    fail "$REL has added content that looks like a secret value (rule 5). Remove it. Read secrets with process.env.NAME; never write the value."
  fi

  # 5b. Hex colours new to the file, outside the global stylesheets (rule 6).
  # Strip things that look like hex but are not colours: in-page anchors
  # (href="#about"), JS private fields (this.#abc) and issue refs (// #123).
  hex_values() {
    sed -E \
      -e 's/(href|to)=[{]?["'"'"'`]#[A-Za-z0-9_-]*//g' \
      -e 's/\.#[A-Za-z_][A-Za-z0-9_]*//g' \
      -e 's/(\/\/|\/\*).*#[0-9]+.*$//' \
    | grep -oE '(^|[^&0-9A-Za-z_])#([0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{3})([^0-9A-Za-z_]|$)' \
    | grep -oE '#[0-9A-Fa-f]+' | tr 'a-f' 'A-F' | sort -u
  }
  case "$REL_LC" in
    awsp-website/src/app/globals.css|awsp-website/src/styles/tokens.css) ;;
    awsp-website/src/*)
      case "$REL_LC" in
        *.ts|*.tsx|*.js|*.jsx|*.mjs|*.css|*.scss)
          NEW_HEX="$(comm -23 <(printf '%s\n' "$ADDED" | hex_values) <(printf '%s\n' "$REMOVED" | hex_values) | tr '\n' ' ')"
          if [ -n "${NEW_HEX// /}" ]; then
            fail "$REL adds hard-coded hex colour(s): ${NEW_HEX}(rule 6). Use a design token from awsp-website/src/app/globals.css, e.g. var(--token-name)."
          fi
          ;;
      esac
      ;;
  esac
fi

[ "$FAIL" -eq 0 ] && exit 0
exit 2
