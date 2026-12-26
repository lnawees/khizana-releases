# build 3's code (PERF-4, the icons): built for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-4
time bash "$TOOLS/build.sh" > /tmp/build-d.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-d.txt | head -20; tail -40 /tmp/build-d.txt; exit 1; }
grep khizana /tmp/build-d.txt | head -1; cat /tmp/app.path; touch /tmp/ready-4
