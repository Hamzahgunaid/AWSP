#!/usr/bin/env bash
# run-tests.sh: project checks for awsp-website (CLAUDE.md hard rule 9).
#
# Usage:
#   scripts/run-tests.sh              typecheck + lint on files changed on this branch
#   scripts/run-tests.sh --full-lint  typecheck + lint on the whole app
#
# Runs as the Claude Code Stop hook. Exits non-zero when any check fails
# (exit 2 so the agent sees the message and keeps working).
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

cd "$APP" || { echo "run-tests: awsp-website/ not found" >&2; exit 2; }

if [ ! -d node_modules ]; then
  echo "run-tests: node_modules missing. Run 'npm ci' in awsp-website/ first." >&2
  exit 2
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
else
  cd "$ROOT" || exit 2
  MB="$(git merge-base HEAD "$BASE" 2>/dev/null || true)"
  {
    [ -n "$MB" ] && git diff --name-only --diff-filter=ACMR "$MB" HEAD -- awsp-website
    git diff --name-only --diff-filter=ACMR HEAD -- awsp-website
    git ls-files --others --exclude-standard -- awsp-website
  } | grep -E '\.(ts|tsx|js|jsx|mjs|cjs)$' | sort -u > "${TMPDIR:-/tmp}/run-tests-files.$$"

  FILES=()
  while IFS= read -r f; do
    [ -f "$ROOT/$f" ] && FILES+=("${f#awsp-website/}")
  done < "${TMPDIR:-/tmp}/run-tests-files.$$"
  rm -f "${TMPDIR:-/tmp}/run-tests-files.$$"

  cd "$APP" || exit 2
  if [ "${#FILES[@]}" -eq 0 ]; then
    echo "run-tests: lint skipped (no changed lintable files under awsp-website/ vs ${BASE})"
  else
    echo "run-tests: lint (${#FILES[@]} changed file(s) vs ${BASE})"
    if ! npx --no-install eslint "${FILES[@]}"; then
      echo "run-tests: LINT FAILED on changed files" >&2
      FAIL=1
    fi
  fi
fi

# ---------- Unit tests, only if a test script exists ----------
cd "$APP" || exit 2
if node -e 'process.exit(require("./package.json").scripts?.test ? 0 : 1)' 2>/dev/null; then
  echo "run-tests: unit tests (npm test)"
  if ! npm test --silent; then
    echo "run-tests: TESTS FAILED" >&2
    FAIL=1
  fi
else
  echo "run-tests: unit tests skipped (no test script in package.json)"
fi

if [ "$FAIL" -ne 0 ]; then
  echo "run-tests: FAILED. Fix the errors above before ending the session (rule 9)." >&2
  exit 2
fi
echo "run-tests: all checks passed"
exit 0
