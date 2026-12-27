# a paper's own size typed in on an iPhone held on its side; then the strips once more, with the way they clear
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" phone -i side pressboxlog pressbox up strips
uptime
