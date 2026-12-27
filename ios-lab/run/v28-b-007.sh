# TestFlight's build 8 on an iPad with the newest system: every box with its keyboard, on its side and upright, then the lists, the reader and a book beside its PDF
export REF=claude/project-thread-6phqo4
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i tidy side pressbox boxes comeback
bash "$TOOLS/go.sh" pad up pressbox boxes comeback liststay
bash "$TOOLS/go.sh" pad reader placebeside wins hold press
uptime
