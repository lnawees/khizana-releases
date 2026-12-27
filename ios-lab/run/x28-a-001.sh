# the notebook (khizana PR 429) and the tools' covers (PR 430) over my branch: a note that keeps its line, its caret and its keyboard as the device is turned
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-1
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-1
