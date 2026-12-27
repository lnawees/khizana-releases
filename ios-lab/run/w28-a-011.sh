# iPadOS 16.4: every open pull request of khizana laid over PR 433 (429 the notebook, 430 the tools' covers, 431 and 432 «المطبعة», 434 verses and tables), before
# any of them comes into a copy: the notes' menu with a paste and one step back, «المطبعة» from its scrambled files, verses and lines
export REF=claude/project-thread-6phqo4 MERGE="429 430 431 432 434"; rm -f /tmp/ready-11
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT|press-pack" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep -E "^khizana|^with|press-pack" /tmp/build-c.txt; cat /tmp/app.path; touch /tmp/ready-11
bash "$TOOLS/go.sh" pad -i notemenu press
bash "$TOOLS/go.sh" pad verses lines
uptime
