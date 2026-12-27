# iOS 26.5: a tool's first page with its binding and its name in its first frame; a cover full screen up with its name, the strips with it. Then a finger at random
export MERGE="429 430"
bash "$TOOLS/build.sh" > /tmp/build-f.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-f.txt | head -20; tail -40 /tmp/build-f.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-f.txt
TIMES=1 PART='Khizana|a tool from|far down, then a book|as it was' bash "$TOOLS/go.sh" phone -i opening
SEED=85 COUNT=120 bash "$TOOLS/go.sh" phone monkey
bash "$TOOLS/go.sh" phone reader wins
uptime
