# iPadOS 27.2: the last commit of khizana PR 433 (wherever the program puts a page it stands), once the walk before has ended; then pages opened from scrolled ones, filmed,
# upright and on its side, and the notes' menu with a paste and one step back (PR 429 at 9880184d)
for i in $(seq 1500); do [ -e /tmp/lab/out/b-002/exit.txt ] && break; sleep 1; done
export REF=claude/project-thread-6phqo4 MERGE="429 430"
git -C "$KZ" fetch -q --depth=1 origin "$REF"; git -C "$KZ" rev-parse FETCH_HEAD
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-b.txt; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i opening
bash "$TOOLS/go.sh" pad side opening up
bash "$TOOLS/go.sh" pad notemenu
uptime
