# iPadOS 27.2, the program as it is in main: its page ended out of sight, whatever stood on the screen
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i killedany killed
bash "$TOOLS/go.sh" pad side killedany up
uptime
