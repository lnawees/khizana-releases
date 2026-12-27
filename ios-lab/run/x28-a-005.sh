# iOS 26.5: the cure as it is in the program: a page put elsewhere has its bars (copies held to the glass), its rows and its covers from the first frame. Filmed: come back to, opened, begun anew
export MERGE="429 430"
time bash "$TOOLS/build.sh" > /tmp/build-e.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-e.txt | head -20; tail -40 /tmp/build-e.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-e.txt
bash "$TOOLS/go.sh" phone -i late
TIMES=1 bash "$TOOLS/go.sh" phone opening
uptime
