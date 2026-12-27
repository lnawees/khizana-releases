# the oldest iPadOS Khizana is offered to (16.4), with the cures (khizana PR 433) and the notebook (PR 429): the tools at the first tap, a note turned, pulled onto the keyboard, written
export REF=claude/project-thread-6phqo4 MERGE="429 430"
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 876b306894c9fb57027ce9d56a101b564f2ce8d5 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i tooltap pull noteend turnkeys
bash "$TOOLS/go.sh" pad notebook
uptime
