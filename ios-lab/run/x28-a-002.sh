# the app with the page that closes the keyboard itself (khizana PR 433), with the notebook (PR 429) and the tools' covers (PR 430); once the walks before it have ended
n=0; while [ $n -lt 4 ]; do if pgrep -f go.mjs > /dev/null; then n=0; else n=$((n + 1)); fi; sleep 2; done
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-2
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 876b306894c9fb57027ce9d56a101b564f2ce8d5 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-b.txt; cat /tmp/app.path; touch /tmp/ready-2
