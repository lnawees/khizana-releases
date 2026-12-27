# the oldest iPadOS (16.4): the app with the page that stands where it was put (khizana PR 433), and the notebook (PR 429)
export REF=claude/project-thread-6phqo4 MERGE="429 430"
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = ac890c23ce807654f7b0a1d9bedb401f8a9a3044 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i opening home
bash "$TOOLS/go.sh" pad side opening up
bash "$TOOLS/go.sh" pad reader
uptime
