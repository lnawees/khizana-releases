# the branch's head (PERF-4: «الكتب» shows its first books first): built for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-8
time bash "$TOOLS/build.sh" > /tmp/build-g.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-g.txt | head -20; tail -40 /tmp/build-g.txt; exit 1; }
grep khizana /tmp/build-g.txt | head -1; cat /tmp/app.path; touch /tmp/ready-8
