# the oldest iPadOS (16.4) with the last commit (khizana PR 433), the notebook (PR 429)
export REF=claude/project-thread-6phqo4 MERGE="429 430"
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 9eb89e1a902bde008a551b0756fac0d68c7d5f16 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i opening home wins
bash "$TOOLS/go.sh" pad side opening up
SEED=72 bash "$TOOLS/go.sh" pad monkey
uptime
