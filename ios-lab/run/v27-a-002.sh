# the last commit (RDR-11: larger letters keep the words being read too), for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-2
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep khizana /tmp/build-b.txt | head -1; cat /tmp/app.path; touch /tmp/ready-2
