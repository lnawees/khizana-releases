# the app whose worker draws the gold words: the same dots in WebKit? «الكتب» thrown, a PDF read by a finger, every screen
for i in $(seq 700); do [ -e /tmp/ready-6 ] && break; sleep 3; done; [ -e /tmp/ready-6 ] || { echo "no app"; exit 1; }
rm -f /tmp/kc-*
bash "$TOOLS/go.sh" pad -i wordsame
EACH=1 WAYS='as it is|as it is again' bash "$TOOLS/go.sh" pad klibcost
for f in $(ls -S /tmp/kc-*.txt | head -2); do n=$(basename "$f" .txt); python3 "$TOOLS/tree.py" "$f" 1 > "$OUT/$n-tree.txt" 2>&1; python3 "$TOOLS/tree.py" "$f" 1 incl 260 > "$OUT/$n-incl.txt" 2>&1; done
bash "$TOOLS/go.sh" pad pdf frames home glass
uptime
