#!/usr/bin/env bash
# Check that packages/site_kit/ is byte-identical between this repo and another one.
#   same-as.sh <other repo path>
# Lists every difference (only here, only there, differing) and exits 1 if there is any;
# exits 2 on a usage error. node_modules and .DS_Store are ignored.
set -euo pipefail

if [ "$#" -ne 1 ] || [ "$1" = "-h" ] || [ "$1" = "--help" ]; then
  echo "usage: same-as.sh <other repo path>" >&2
  echo "  checks that packages/site_kit/ is byte-identical in this repo and the other one" >&2
  exit 2
fi

here_kit="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
other_kit="$1/packages/site_kit"

if [ ! -d "$other_kit" ]; then
  echo "same-as: no packages/site_kit in $1" >&2
  exit 2
fi

if diff -rq -x node_modules -x .DS_Store "$here_kit" "$other_kit"; then
  echo "same-as: packages/site_kit is identical in both repos"
else
  echo "same-as: packages/site_kit differs ($here_kit vs $other_kit)" >&2
  exit 1
fi
