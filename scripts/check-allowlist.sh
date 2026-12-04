#!/usr/bin/env bash
# check-allowlist.sh: fails when .claude/rule-check-allow has any entry.
#
# The allow-list may hold entries only while a brief is being built.
# It must be empty in every pull request to main. CI runs this script.
#
# Usage: scripts/check-allowlist.sh [path-to-allow-list]
# Exit codes: 0 empty (comments and blank lines only), 1 has entries.

set -u

FILE="${1:-.claude/rule-check-allow}"

if [ ! -f "$FILE" ]; then
  echo "check-allowlist: $FILE not found (treated as empty)."
  exit 0
fi

if [ ! -r "$FILE" ]; then
  echo "check-allowlist: FAILED. $FILE cannot be read." >&2
  exit 1
fi

ENTRIES="$(sed -e 's/#.*$//' -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//' "$FILE" | grep -v '^$' || true)"

if [ -n "$ENTRIES" ]; then
  echo "check-allowlist: FAILED. $FILE must be empty before merge. Entries found:" >&2
  printf '%s\n' "$ENTRIES" | sed 's/^/  /' >&2
  echo "::error file=$FILE::rule-check allow-list is not empty. Remove all entries before this pull request is merged."
  exit 1
fi

echo "check-allowlist: OK ($FILE has no entries)."
exit 0
