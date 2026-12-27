# the same app of the newest kit (Xcode 27) for the other lab's older system too; the strips again, with the way they clear
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" pad -i up strips
uptime
