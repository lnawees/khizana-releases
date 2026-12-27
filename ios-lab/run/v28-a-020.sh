# the notebook with my cures over it: the caret's line kept in sight, the keyboard pulled down by a finger, a turn that leaves it
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-20
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-20
