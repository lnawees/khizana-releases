# the three looks of a page (RDR-38), and the strips once more, with main as it is this morning
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep khizana /tmp/build-b.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" phone -i strips pagelooks
uptime
