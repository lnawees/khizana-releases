# the build that is to be merged (an Intel Mac of its own: the others have none free)
export REF=claude/project-thread-6phqo4; bash "$TOOLS/calm.sh"; rm -f /tmp/ready-1
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path; touch /tmp/ready-1
