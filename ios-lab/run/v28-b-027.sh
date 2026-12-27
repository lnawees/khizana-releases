# the متن's words told apart from the شرح's (RDR-39), in the print's lines, with main as it is now
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep khizana /tmp/build-b.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" phone -i voices
uptime
