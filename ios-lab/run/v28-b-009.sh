# an iPhone held on its side, with the program as it is now
xcrun simctl shutdown "$(cat /tmp/pad.udid)"
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i first home sidephone
bash "$TOOLS/go.sh" phone side pressbox boxes comeback liststay up
uptime
