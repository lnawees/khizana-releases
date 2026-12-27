# a note begun by two quick taps keeps its keyboard; a prayer read again at its very line
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path
bash "$TOOLS/app.sh" give
