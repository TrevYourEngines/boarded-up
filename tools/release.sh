#!/bin/bash
# Commits and pushes the version at the top of CHANGELOG.md. Run build.py and check.py first: it stops unless every check passed on this build.
# TRAILERS="..." adds lines to the end of the commit message.
set -euo pipefail
cd "$(dirname "$0")/.."
[ "$(git symbolic-ref --short HEAD)" = main ] || { echo 'switch to main first'; exit 1; }
V=$(grep -m1 -oE '^## [0-9]+\.[0-9]+\.[0-9]+' CHANGELOG.md | cut -c4-)
git pull -q --ff-only origin main 2>/dev/null || { echo 'main moved on GitHub: bring that in first'; exit 1; }
[ -z "$(git log --format=%s --grep "^Release $V\$")" ] || { echo "$V is already released: add a new entry to CHANGELOG.md"; exit 1; }
B=$(cat index.html sw.js | sha256sum); python3 build.py >/dev/null
[ "$B" = "$(cat index.html sw.js | sha256sum)" ] || { echo 'index.html or sw.js was out of date, and is now rebuilt. Run check.py, then release again'; exit 1; }
python3 check.py --passed || { echo 'run those with check.py, then release again'; exit 1; }
if git grep -nIiE --untracked '[[:alnum:]_.]+@(gmail|icloud|yahoo|outlook|hotmail)\.|claude\.ai/|/mnt/project' -- . ':!tools/release.sh'; then echo 'private text above: nothing released'; exit 1; fi
git add -A
git status --short
git commit -q -m "Release $V" -m "$(awk -v v="## $V" 'index($0,v)==1{on=1;next} /^## /{on=0} on' CHANGELOG.md | sed '/./,$!d')" ${TRAILERS:+-m "$TRAILERS"}
git push origin main
git log --oneline -1
