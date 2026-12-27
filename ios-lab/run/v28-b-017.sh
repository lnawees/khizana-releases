# Khizana itself ended by the system out of sight, and its page alone: all comes back as it stood; put away by the reader, the home page
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" phone -i up ended killed
uptime
