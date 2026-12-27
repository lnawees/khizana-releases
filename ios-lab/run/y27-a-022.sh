# … and on an iPad: a note written, or only read, as it is turned
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-22
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-22
bash "$TOOLS/go.sh" pad -i turnkeys notebook
uptime
