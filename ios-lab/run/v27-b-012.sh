# the last commit, on the newest iPhone (the Mac builds it first, no walk goes on meanwhile)
export REF=claude/project-thread-6phqo4
xcrun simctl shutdown all
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i first home longs liststay
bash "$TOOLS/go.sh" phone reader sheets wins pdf pdfzoom
uptime
