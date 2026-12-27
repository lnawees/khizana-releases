# the strips over and under the page, in every look (this iPad's library is empty: the home page's walk brings books first)
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i first home strips
bash "$TOOLS/go.sh" pad side strips up
uptime
