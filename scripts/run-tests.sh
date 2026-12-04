#!/usr/bin/env bash
# run-tests.sh: project checks for awsp-website (CLAUDE.md hard rule 9).
#
# Usage:
#   scripts/run-tests.sh              typecheck + lint on files changed on this branch
#   scripts/run-tests.sh --full-lint  typecheck + lint on the whole app
#
# Runs as the Claude Code Stop hook (hook JSON on stdin).
# On failure it exits 2, so the agent sees the message and keeps working.
# If the hook has already blocked once in this stop sequence
# (stop_hook_active = true), it reports the failure but exits 0, so a session
# cannot be trapped by a failure it cannot fix within its brief.
#
# "Changed on this branch" means files under awsp-website/ that differ from
# the merge base with $RUN_TESTS_BASE (default: origin/main), plus uncommitted
# and untracked files. Full lint is reported in CI but is not blocking yet:
# the app has known baseline lint errors (see CONTEXT.md).

set -u

ROOT="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null || pwd)}"
APP="$ROOT/awsp-website"
BASE="${RUN_TESTS_BASE:-origin/main}"
FULL_LINT=0
[ "${1:-}" = "--full-lint" ] && FULL_LINT=1

# ---------- Hook input (only when stdin is not a terminal) ----------
STOP_ACTIVE=0
if [ ! -t 0 ]; then
  INPUT="$(cat 2>/dev/null || true)"
  if printf '%s' "$INPUT" | grep -qE '"stop_hook_active"[[:space:]]*:[[:space:]]*true'; then
    STOP_ACTIVE=1
  fi
fi

finish_fail() {
  if [ "$STOP_ACTIVE" -eq 1 ]; then
    echo "run-tests: FAILED again after one retry. Report the failure above in the session report; it is not blocking the stop." >&2
    exit 0
  fi
  echo "run-tests: FAILED. Fix the errors above before ending the session (rule 9)." >&2
  exit 2
}

cd "$ROOT" || { echo "run-tests: repository root not found" >&2; exit 2; }

# ---------- Changed files ----------
MB="$(git merge-base HEAD "$BASE" 2>/dev/null || true)"
if [ -z "$MB" ]; then
  echo "run-tests: WARNING: base '$BASE' not found. Only uncommitted and untracked files are linted. Run 'git fetch origin main' or set RUN_TESTS_BASE." >&2
fi
LIST="$(mktemp)"
trap 'rm -f "$LIST"' EXIT
{
  [ -n "$MB" ] && git diff --name-only --diff-filter=ACMR "$MB" HEAD -- awsp-website
  git diff --name-only --diff-filter=ACMR HEAD -- awsp-website
  git ls-files --others --exclude-standard -- awsp-website
} | sort -u > "$LIST"

FILES=()
while IFS= read -r f; do
  case "$f" in
    *.ts|*.tsx|*.js|*.jsx|*.mjs|*.cjs) [ -f "$ROOT/$f" ] && FILES+=("./${f#awsp-website/}") ;;
  esac
done < "$LIST"
APP_CHANGED=0
[ "${#FILES[@]}" -gt 0 ] && APP_CHANGED=1

cd "$APP" || { echo "run-tests: awsp-website/ not found" >&2; exit 2; }

if [ ! -d node_modules ]; then
  if [ "$APP_CHANGED" -eq 0 ] && [ "$FULL_LINT" -eq 0 ]; then
    echo "run-tests: WARNING: node_modules missing and no app code files changed. Checks skipped. Run 'npm ci' in awsp-website/ before changing app code." >&2
    exit 0
  fi
  echo "run-tests: node_modules missing. Run 'npm ci' in awsp-website/ first." >&2
  finish_fail
fi

FAIL=0

# ---------- Typecheck (always full) ----------
echo "run-tests: typecheck (npx tsc --noEmit)"
if ! npx --no-install tsc --noEmit; then
  echo "run-tests: TYPECHECK FAILED" >&2
  FAIL=1
fi

# ---------- Lint ----------
if [ "$FULL_LINT" -eq 1 ]; then
  echo "run-tests: lint (full app)"
  if ! npm run --silent lint; then
    echo "run-tests: LINT FAILED" >&2
    FAIL=1
  fi
elif [ "${#FILES[@]}" -eq 0 ]; then
  echo "run-tests: lint skipped (no changed lintable files under awsp-website/ vs ${BASE})"
else
  echo "run-tests: lint (${#FILES[@]} changed file(s) vs ${BASE})"
  if ! npx --no-install eslint "${FILES[@]}"; then
    echo "run-tests: LINT FAILED on changed files" >&2
    FAIL=1
  fi
fi

# ---------- Unit tests, only if a test script exists ----------
if node -e 'process.exit(require("./package.json").scripts?.test ? 0 : 1)' 2>/dev/null; then
  echo "run-tests: unit tests (npm test)"
  if ! npm test --silent; then
    echo "run-tests: TESTS FAILED" >&2
    FAIL=1
  fi
else
  echo "run-tests: unit tests skipped (no test script in package.json)"
fi

[ "$FAIL" -ne 0 ] && finish_fail
echo "run-tests: all checks passed"
exit 0
