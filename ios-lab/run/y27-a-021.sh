# the notebook on an iPad, with my cures over PR 429 and 430
export REF=claude/project-thread-6phqo4 MERGE="429 430"
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i notebook
uptime
