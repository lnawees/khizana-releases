# the last build before TestFlight's number 6 (WIN-7: a book with its PDF beside it keeps its place), for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-1
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path; touch /tmp/ready-1
