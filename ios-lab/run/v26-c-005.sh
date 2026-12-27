# the page let go as a window goes; the hand beside the text on a tablet's side
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path
bash "$TOOLS/app.sh" give
