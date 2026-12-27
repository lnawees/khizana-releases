# the iPhone's app with the page that stands where it was put (khizana PR 433), the notebook (PR 429) and the tools' covers (PR 430); once the walks before it have ended
n=0; while [ $n -lt 4 ]; do if pgrep -f go.mjs > /dev/null; then n=0; else n=$((n + 1)); fi; sleep 2; done
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-3
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = ac890c23ce807654f7b0a1d9bedb401f8a9a3044 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-b.txt; cat /tmp/app.path; touch /tmp/ready-3
uptime
