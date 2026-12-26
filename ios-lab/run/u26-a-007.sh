# the branch's head (PERF-4: the scrolling and «الكتب»): built for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-7
time bash "$TOOLS/build.sh" > /tmp/build-f.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-f.txt | head -20; tail -40 /tmp/build-f.txt; exit 1; }
grep khizana /tmp/build-f.txt | head -1; cat /tmp/app.path; touch /tmp/ready-7
