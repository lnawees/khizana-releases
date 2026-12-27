# the last commit (NAV-2: a list keeps its row as the screen turns and books come in over it), for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-3; sleep 5
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path; touch /tmp/ready-3
