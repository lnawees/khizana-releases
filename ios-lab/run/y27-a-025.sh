# iPadOS 27.2: every tool opens at the first tap; a note turned with its keyboard; the system's own menu and keyboards over a note
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-25
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-25
bash "$TOOLS/go.sh" pad -i tooltap turnkeys notemenu
uptime
