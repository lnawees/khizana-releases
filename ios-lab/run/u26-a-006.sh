# the branch's head (QRN-1: the mushaf's page to the glass' edge): built for this Mac's simulators
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-6
time bash "$TOOLS/build.sh" > /tmp/build-e.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-e.txt | head -20; tail -40 /tmp/build-e.txt; exit 1; }
grep khizana /tmp/build-e.txt | head -1; cat /tmp/app.path; touch /tmp/ready-6
