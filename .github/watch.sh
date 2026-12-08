#!/usr/bin/env bash
# Run by .github/workflows/watch.yml every few minutes (TEST-6 in lnawees/khizana docs/rules/program.md).
# Notices new pushes to the private lnawees/khizana and starts build.yml here for them:
#   1. the public release, when main carries a new version in tauri.conf.json together with
#      app/release-notes/<version>.md and that version is not released here yet (UPD-6);
#   2. the next «نسخة المطوّر» (UPD-7), from the newest push that changed the program (app/, core/,
#      Cargo.toml, Cargo.lock), unless that commit's build has started already or its program is the
#      same as the test copy's (a branch merged into main, say);
#   3. a small commit here after 45 quiet days, because GitHub turns a public repository's schedules
#      off after 60 days without activity.
# Reads khizana with SOURCE_TOKEN (read-only), and this repository with GH_TOKEN (this run's own).
# DRY_RUN=1 only says what it would do. Prints commits and branch names, never file contents.
set -euo pipefail

SRC=lnawees/khizana
OWN=${GITHUB_REPOSITORY:-lnawees/khizana-releases}
PROGRAM='^(app/|core/|Cargo\.toml$|Cargo\.lock$)'
ZERO=0000000000000000000000000000000000000000

src() { if [ -n "${SOURCE_TOKEN:-}" ]; then GH_TOKEN=$SOURCE_TOKEN gh api "$@"; else gh api "$@"; fi; }
own() { gh api "$@"; }
say() { echo "$*"; if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then echo "- $*" >>"$GITHUB_STEP_SUMMARY"; fi; }
# 0 when the address answers, 1 when it is not there (404); stops on any other error, so that a
# failing GitHub is never taken for "not released yet"
exists() {
  local err
  if err=$("$1" "$2" --silent 2>&1); then return 0; fi
  if grep -q 'HTTP 404' <<<"$err"; then return 1; fi
  echo "::error::$2: $err"
  exit 1
}
build() { # kind commit number-or-version what
  if [ -n "${DRY_RUN:-}" ]; then say "would start $4."; return; fi
  own -X POST "repos/$OWN/actions/workflows/build.yml/dispatches" \
    -f ref=main -f "inputs[kind]=$1" -f "inputs[sha]=$2" -f "inputs[run]=$3"
  say "started $4."
}
# the program's part of a commit: the tree ids of app/, core/, Cargo.toml and Cargo.lock
program() { src "repos/$SRC/git/trees/$1" --jq '[.tree[] | select(.path | test("^(app|core|Cargo\\.toml|Cargo\\.lock)$")) | .path + ":" + .sha] | join(" ")'; }

# build.yml's runs, newest first, each named "<kind> <number or version> <commit>" (its run-name).
# A commit or a version counts as started once a run for it exists, unless that run was cancelled
# (a newer test copy replaced it). A failed build is not started again by itself: push a fix, or
# re-run it in Actions.
RUNS=$(own "repos/$OWN/actions/workflows/build.yml/runs?per_page=100")
ALL=$(jq -r '.workflow_runs[].display_title' <<<"$RUNS")
LIVE=$(jq -r '.workflow_runs[] | select(.conclusion != "cancelled") | .display_title' <<<"$RUNS")
started() { awk -v k="$1" -v w="$2" -v f="$3" '$1 == k && $f == w { found = 1 } END { exit !found }' <<<"$LIVE"; }

# 1. public release
VERSION=$(src "repos/$SRC/contents/app/src-tauri/tauri.conf.json?ref=main" \
  -H "Accept: application/vnd.github.raw+json" | jq -r .version)
if exists own "repos/$OWN/releases/tags/v$VERSION"; then
  say "خزانة $VERSION is released."
elif ! exists src "repos/$SRC/contents/app/release-notes/$VERSION.md?ref=main"; then
  say "main carries $VERSION without app/release-notes/$VERSION.md: no release."
elif started release "$VERSION" 2; then
  say "the release of $VERSION has started already (if it failed, re-run it in Actions)."
else
  MAIN=$(src "repos/$SRC/commits/main" --jq .sha)
  build release "$MAIN" "$VERSION" "the public release $VERSION from main ${MAIN:0:7}"
fi

# 2. test copy: the newest push that changed the program
EVENTS=$(src "repos/$SRC/activity?per_page=50" \
  --jq '.[] | select(.activity_type != "branch_deletion" and (.ref | startswith("refs/heads/")))
        | [.after, .before, (.ref | ltrimstr("refs/heads/"))] | @tsv')
FOUND="" BRANCH=""
while IFS=$'\t' read -r AFTER BEFORE REF; do
  [ -n "$AFTER" ] && [ "$AFTER" != "$ZERO" ] || continue
  BASE=$BEFORE
  if [ "$BEFORE" = "$ZERO" ]; then BASE=main; fi # a new branch: what it adds to main
  # if the comparison fails (a commit force-pushed away), take the push to be safe
  if FILES=$(src "repos/$SRC/compare/$BASE...$AFTER" --jq '(.files // [])[].filename' 2>/dev/null); then
    grep -qE "$PROGRAM" <<<"$FILES" || continue
  fi
  FOUND=$AFTER BRANCH=$REF
  break
done <<<"$EVENTS"
# the commit of the newest test copy that is published or being built
CURRENT=$(jq -r 'first(.workflow_runs[] | select((.display_title | startswith("test-copy "))
  and (.status != "completed" or .conclusion == "success")) | .display_title | split(" ")[2]) // ""' <<<"$RUNS")
if [ -z "$FOUND" ]; then
  say "none of the last 50 pushes changed the program."
elif started test-copy "$FOUND" 3; then
  say "the newest change to the program, ${FOUND:0:7} ($BRANCH), has its test copy."
else
  NEW=$(program "$FOUND")
  OLD=""
  if [ -n "$CURRENT" ]; then OLD=$(program "$CURRENT"); fi
  if [ -n "$NEW" ] && [ "$NEW" = "$OLD" ]; then
    say "${FOUND:0:7} ($BRANCH) has the same program as the test copy from ${CURRENT:0:7}: nothing to build."
  else
    LAST=$(curl -fsSL "https://github.com/$OWN/releases/download/test/latest.json" | jq -r '.version // ""')
    N=$(awk -v last="$LAST" '
      BEGIN { if (match(last, /-test\.[0-9]+$/)) n = substr(last, RSTART + 6) + 0 }
      $1 == "test-copy" && $2 ~ /^[0-9]+$/ && $2 + 0 > n { n = $2 + 0 }
      END { print n + 1 }' <<<"$ALL")
    build test-copy "$FOUND" "$N" "نسخة المطوّر $N from ${FOUND:0:7} ($BRANCH)"
  fi
fi

# 3. keep the schedule alive
LASTCOMMIT=$(own "repos/$OWN/commits?per_page=1" --jq '.[0].commit.committer.date')
DAYS=$((($(date +%s) - $(date -d "$LASTCOMMIT" +%s)) / 86400))
if [ "$DAYS" -ge 45 ]; then
  if [ -n "${DRY_RUN:-}" ]; then
    say "would commit .github/alive ($DAYS quiet days)."
  else
    SHA=$(own "repos/$OWN/contents/.github/alive" --jq .sha 2>/dev/null || true)
    own -X PUT "repos/$OWN/contents/.github/alive" --silent \
      -f message="Keep the build watcher on: GitHub stops schedules after 60 quiet days" \
      -f content="$(date -u +%F | base64)" ${SHA:+-f sha="$SHA"}
    say "committed .github/alive after $DAYS quiet days."
  fi
fi
