# iPadOS 27.2 with the program as it is now: the letters at «أكبر», upright and on its side, and its printed lines at 1 and at 1.25
xcrun simctl shutdown "$(cat /tmp/pad.udid)"
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
bash "$TOOLS/go.sh" pad -i bigger lines
bash "$TOOLS/go.sh" pad side bigger first up
uptime
