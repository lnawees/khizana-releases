#!/usr/bin/env bash
# Run by .github/workflows/watch.yml every few minutes (TEST-6 in lnawees/khizana docs/rules/program.md).
# Notices new pushes to the private lnawees/khizana and starts build.yml here for them:
#   1. the public release, when main carries a new version in tauri.conf.json together with
#      app/release-notes/<version>.md and that version is not released here yet (UPD-6);
#   2. main with every open pull request of khizana merged over it for the iPhone and the iPad, on TestFlight
#      (ios.yml), only when asked for (PLAT-20);
#   3. the online search of «مكتبة خزانة» brought up to date when the library's list changed (search.yml, SRCH-25);
#   4. the links of a tool («شرح المتون الحوزوية», «مصحف القراءات والتفسير») carried over when one of its books was
#      written again in the library (links.yml, SHR-32);
#   5. a small commit here after 45 quiet days, because GitHub turns a public repository's schedules
#      off after 60 days without activity.
# Reads khizana with SOURCE_TOKEN (read-only), and this repository with GH_TOKEN (this run's own).
# «نسخة المطوّر» (UPD-7) is NOT started by a push any more (Ali, 2026-12-28: «bundle them together, then push one developer
# copy … if I tell you that this is a bundle, I want to test it now, then it goes to the developer copy»). It is made only when
# asked for, with BUNDLE: the numbers of the bundle's pull requests («462 470»), merged over main in that order, or «main» for
# main alone. A run with BUNDLE does that and nothing else.
# IOS_NOW=now makes the iPhone's and iPad's copy at once; with BUNDLE too, of main and the bundle's pull requests alone, not of
# every open one (Ali, 2026-12-30: one bundle tried on all platforms), and that run makes no «نسخة المطوّر». DRY_RUN=1 only says what it would do. Prints commits and branch names, never file contents.
set -euo pipefail

SRC=lnawees/khizana
OWN=${GITHUB_REPOSITORY:-lnawees/khizana-releases}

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
build() { # kind commit number-or-version what [commits to merge over it] [key]
  if [ -n "${DRY_RUN:-}" ]; then say "would start $4."; return; fi
  own -X POST "repos/$OWN/actions/workflows/build.yml/dispatches" \
    -f ref=main -f "inputs[kind]=$1" -f "inputs[sha]=$2" -f "inputs[run]=$3" \
    ${5:+-f "inputs[merge]=$5"} ${6:+-f "inputs[key]=$6"}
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
# (compared as text: awk compares two number-like words as numbers, and a key such as «55455851e871» reads as
# 55455851×10^871, infinite like «9588e9955838», so a new test copy passed for built and never started)
started() { awk -v k="$1" -v w="$2" -v f="$3" '$1 == k && ($f "") == (w "") { found = 1 } END { exit !found }' <<<"$LIVE"; }

# A bundle was asked for: its developer copy, and nothing else of what is below (TEST-6)
if [ -n "${BUNDLE:-}" ]; then
  stop() { say "NO COPY: $1"; echo "::error::no copy: $1"; exit 1; }
  read -ra ASKED <<<"$(tr ',#\n' '   ' <<<"$BUNDLE")"
  [ "${#ASKED[@]}" -gt 0 ] || stop "say which pull requests are in the bundle, or «main»."
  MAIN=$(src "repos/$SRC/commits/main" --jq .sha)
  KEYSRC="main $(program "$MAIN")" HEADS="" NAMES=""
  for NUM in "${ASKED[@]}"; do
    [ "$NUM" != main ] || continue
    [[ "$NUM" =~ ^[0-9]+$ ]] || stop "«$NUM» is not a pull request's number."
    PR=$(src "repos/$SRC/pulls/$NUM" --jq '"\(.state) \(.merged) \(.base.ref) \(.head.repo.full_name) \(.head.sha)"') || stop "pull request #$NUM can't be read."
    read -r STATE MERGED BASE FROM SHA <<<"$PR"
    if [ "$MERGED" = true ] && [ "$BASE" = main ]; then say "#$NUM is in main already."; continue; fi
    [ "$STATE $BASE $FROM" = "open main $SRC" ] || stop "#$NUM is not an open pull request into main."
    case " $HEADS " in *" $SHA "*) continue ;; esac
    KEYSRC+=$'\n'"#$NUM $(program "$SHA")"
    HEADS+="${HEADS:+ }$SHA" NAMES+=" + #$NUM (${SHA:0:7})"
  done
  KEY=$(sha1sum <<<"$KEYSRC" | cut -c1-12)
fi
if [ -n "${BUNDLE:-}" ] && [ -z "${IOS_NOW:-}" ]; then
  # the newest copy that came out or is being made; one that failed is made again when asked for again
  HAVE=$(jq -r '[.workflow_runs[] | select(.status != "completed" or .conclusion == "success") | .display_title | split(" ") | select(.[0] == "test-copy")][0] // [] | "\(.[1] // "") \(.[3] // "")"' <<<"$RUNS")
  if [ "${HAVE#* }" = "$KEY" ]; then
    say "نسخة المطوّر ${HAVE% *} is this bundle already: main ${MAIN:0:7}${NAMES} (key $KEY)."
    exit 0
  fi
  LAST=$(curl -fsSL "https://github.com/$OWN/releases/download/test/latest.json" | jq -r '.version // ""')
  N=$(awk -v last="$LAST" '
    BEGIN { if (match(last, /-test\.[0-9]+$/)) n = substr(last, RSTART + 6) + 0 }
    $1 == "test-copy" && $2 ~ /^[0-9]+$/ && $2 + 0 > n { n = $2 + 0 }
    END { print n + 1 }' <<<"$ALL")
  build test-copy "$MAIN" "$N" "نسخة المطوّر $N from main ${MAIN:0:7}${NAMES} (key $KEY)" "$HEADS" "$KEY"
  exit 0
fi

# 1. public release
if [ -z "${BUNDLE:-}" ]; then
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
fi

# 2. main plus every open pull request (from khizana itself, oldest first), named by a key made of the program trees of main
# and of each pull request's head (nothing is started while the list can't be read: it would leave out every pull request).
# (a bundle's are known already)
[ -n "${BUNDLE:-}" ] || MAIN=$(src "repos/$SRC/commits/main" --jq .sha)
# (SOURCE_TOKEN needs «Pull requests: Read-only» for this)
if [ -n "${BUNDLE:-}" ]; then PRS=BUNDLE
elif ! PRS=$(src "repos/$SRC/pulls?state=open&base=main&per_page=100" \
  --jq "[.[] | select(.head.repo.full_name == \"$SRC\")] | sort_by(.number) | .[] | \"\\(.number) \\(.head.sha) \\(.head.ref)\"" 2>&1); then
  echo "::warning::can't list khizana's pull requests ($PRS): no copy for the iPhone and the iPad this time (from main alone it would leave out every open pull request); looked at again next time. If it lasts, SOURCE_TOKEN needs «Pull requests: Read-only»."
  PRS=FAILED
fi
if [ "$PRS" != FAILED ]; then
if [ "$PRS" != BUNDLE ]; then
KEYSRC="main $(program "$MAIN")" HEADS="" NAMES=""
while read -r NUM SHA REF; do
  [ -n "$NUM" ] || continue
  KEYSRC+=$'\n'"#$NUM $(program "$SHA")"
  HEADS+="${HEADS:+ }$SHA" NAMES+=" + #$NUM ($REF ${SHA:0:7})"
done <<<"$PRS"
KEY=$(sha1sum <<<"$KEYSRC" | cut -c1-12)
fi
# The iPhone's and the iPad's copy (PLAT-20; Ali, 2026-12-27, after the new notes were missing from copy 14, which one thread had
# made of its own work: «When I add a feature or edit a feature, I want it to be added in on all platforms»): the same main and
# pull requests, so nothing has to be added there one by one. Not by itself any more (it was once a day until 2026-12-28; Ali: «before
# the public update, we push it to all platforms … Everything piles up there. Then in one push, all platforms get updated»): only when
# watch.yml is started with `ios` = now. A run is named «ios <number> <commit> <key>»; one started by hand has no key.
# A run asked for that no Mac took within GitHub's quarter of an hour is started again, and one that only waited for Apple too
# long; one that failed otherwise waits to be asked for again.
IOS='[]'
for P in 1 2 3 4 5; do
  IOS=$(own "repos/$OWN/actions/workflows/ios.yml/runs?per_page=100&page=$P" | jq -c '[.workflow_runs[]
    | (.display_title | split(" ")) as $t | select($t[0] == "ios" and ($t[1] // "" | test("^[0-9]+$")))
    | {n: ($t[1] | tonumber), key: ($t[3] // ""), id, open: (.status != "completed"), end: .conclusion, tries: .run_attempt, at: (.created_at | fromdateiso8601)}]')
  [ "$IOS" = '[]' ] || break
done
MORNING=$(date -u -d "$(date -u +%F) 04:00" +%s)
[ "$(date +%s)" -ge "$MORNING" ] || MORNING=$((MORNING - 86400))
ios() { jq -r --arg key "$KEY" --argjson morning "$MORNING" "$1" <<<"$IOS"; }
N=$(ios '(map(.n) | max // 0) + 1')
AGAIN=$(ios '[.[] | select(.at >= $morning)][0] // {} | select(.key != "" and .end == "failure" and .tries < 8) | .id // ""')
if [ -n "$AGAIN" ] && [ "$(own "repos/$OWN/actions/runs/$AGAIN/jobs" --jq '[.jobs[] | select((.conclusion == "cancelled" and (.steps | length) == 0) or (.name == "answer" and .conclusion == "failure"))] | length')" = 0 ]; then AGAIN=""; fi
if [ "$IOS" = '[]' ]; then
  echo "::warning::no numbered run of ios.yml was found, so the next number is not known: no copy for the iPhone and the iPad this time"
elif [ "$(ios '[.[] | select(.end == "success")][0].key // ""')" = "$KEY" ]; then
  say "the iPhone and the iPad have it all (key $KEY)."
elif [ "$(ios 'any(.[]; .open)')" = true ]; then
  say "a copy for the iPhone and the iPad is being made."
elif [ -n "$AGAIN" ]; then
  [ -n "${DRY_RUN:-}" ] || own -X POST "repos/$OWN/actions/runs/$AGAIN/rerun-failed-jobs" --silent
  say "no Mac took the iPhone's and iPad's copy, or Apple was slow with it: started again."
elif [ -z "${IOS_NOW:-}" ]; then
  say "the iPhone and the iPad: their next copy waits until it is asked for (watch.yml with ios = now)."
elif [ -n "${DRY_RUN:-}" ]; then
  say "would start the iPhone's and iPad's copy $N from main ${MAIN:0:7}${NAMES} (key $KEY)."
else
  own -X POST "repos/$OWN/actions/workflows/ios.yml/dispatches" -f ref=main -f "inputs[sha]=$MAIN" ${HEADS:+-f "inputs[merge]=$HEADS"} \
    -f "inputs[key]=$KEY" -f "inputs[build]=$N" -f "inputs[mac]=xcode-27"
  say "started the iPhone's and iPad's copy $N from main ${MAIN:0:7}${NAMES} (key $KEY)."
fi
fi

[ -z "${BUNDLE:-}" ] || exit 0

# 3. SRCH-25 (Ali, 2026-12-13: «When I upload a new book … you update this»): the online search of «مكتبة خزانة»
# takes in what was published: search.yml runs when the library's list (its ETag) is new since the last run that
# didn't fail (a failed one is tried again up to three times for the same list). Asking costs nothing when the list
# is the same (304).
LIB=https://api.khizanalibrary.org
SRUNS=$(own "repos/$OWN/actions/workflows/search.yml/runs?per_page=50" 2>/dev/null || echo '{"workflow_runs":[]}')
LASTTAG=$(jq -r '[.workflow_runs[] | select(.conclusion != "cancelled" and .conclusion != "failure") | .display_title][0] // "" | sub("^search ?"; "")' <<<"$SRUNS")
CODE=$(curl -s -o /dev/null -D /tmp/lib-head -w '%{http_code}' --max-time 120 ${LASTTAG:+-H "If-None-Match: $LASTTAG"} "$LIB/catalogue" || echo 000)
TAG=$(tr -d '\r' </tmp/lib-head | awk -F': ' 'tolower($1) == "etag" { print $2 }')
if [ "$CODE" = 304 ]; then
  say "the online search has the library's list $LASTTAG."
elif [ "$CODE" != 200 ] || [ -z "$TAG" ]; then
  echo "::warning::the library's list did not answer ($CODE): the online search is looked at next time"
elif [ "$(jq --arg t "search $TAG" '[.workflow_runs[] | select(.display_title == $t and .conclusion == "failure")] | length' <<<"$SRUNS")" -ge 3 ]; then
  echo "::warning::bringing the online search up to $TAG failed three times: see Actions → search"
elif [ -n "${DRY_RUN:-}" ]; then
  say "would bring the online search up to the library's list $TAG (it has ${LASTTAG:-none})."
else
  own -X POST "repos/$OWN/actions/workflows/search.yml/dispatches" -f ref=main -f "inputs[tag]=$TAG"
  say "started bringing the online search up to the library's list $TAG (it had ${LASTTAG:-none})."
fi

# 4. SHR-32 (2026-12-23, after «شرح الكفاية» drew no شرح for ten hours): a tool's links name the volumes of its books
# by their fingerprints, so a linked book written again needs its links carried over to the new volumes. The library
# says which books wait (/shuruh/state: each with the volumes it is now); links.yml carries the links and puts them
# (lnawees/khizana tools/shuruh/follow.py). A run is named by what waits. The same wait is tried three times at most:
# links that cannot be carried by themselves need a person, and the library tells Ali in «التبليغات». A new change
# in the library is a new name.
STATE=$(curl -fsS --max-time 60 "$LIB/shuruh/state" 2>/dev/null || true)
WAIT=$(jq -c '[.tools[] | select((.waiting | length) > 0) | {matn, books: [.waiting[] | {id, now}]}]' <<<"$STATE" 2>/dev/null || true)
if [ -z "$WAIT" ]; then
  say "the library did not say which tools' links wait: looked at again next time."
elif [ "$WAIT" = "[]" ]; then
  say "every tool's links name the library's volumes."
else
  LKEY=$(sha1sum <<<"$WAIT" | cut -c1-12)
  WHAT=$(jq -r '[.[] | "\(.matn) (\(.books | length) of its books)"] | join(", ")' <<<"$WAIT")
  LRUNS=$(own "repos/$OWN/actions/workflows/links.yml/runs?per_page=50" 2>/dev/null || echo '{"workflow_runs":[]}')
  if [ "$(jq '[.workflow_runs[] | select(.status != "completed")] | length' <<<"$LRUNS")" -gt 0 ]; then
    say "the links of $WHAT wait; a run of links.yml is at work."
  elif [ "$(jq --arg t "links $LKEY" '[.workflow_runs[] | select(.display_title == $t and .conclusion != "cancelled")] | length' <<<"$LRUNS")" -ge 3 ]; then
    echo "::warning::carrying the links of $WHAT was tried three times (links $LKEY): they need a person, see Actions → links"
  elif [ -n "${DRY_RUN:-}" ]; then
    say "would carry the links of $WHAT over (links $LKEY)."
  else
    own -X POST "repos/$OWN/actions/workflows/links.yml/dispatches" -f ref=main -f "inputs[key]=$LKEY"
    say "started carrying the links of $WHAT over (links $LKEY)."
  fi
fi

# 5. keep the schedule alive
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
