# how soon after it left may Khizana be ended, and still come back; then the way back filmed, under the screen as it was last seen
bash "$TOOLS/go.sh" phone endedsoon
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" phone -i cameback ended
uptime
