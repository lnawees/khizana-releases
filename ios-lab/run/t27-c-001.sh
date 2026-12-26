# the build that is to be merged, made here (the other Macs are still waited for)
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-1
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path; touch /tmp/ready-1
