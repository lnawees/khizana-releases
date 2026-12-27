# the branch's head joined with main, with a PDF's letters sharp and no page gone white (KLIB-21): built for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-8
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path; touch /tmp/ready-8
