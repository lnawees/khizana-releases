# the app with the packing in it: «الكتب» thrown, a PDF read by a finger, the home page and every screen
for i in $(seq 700); do [ -e /tmp/ready-5 ] && break; sleep 3; done; [ -e /tmp/ready-5 ] || { echo "no app"; exit 1; }
rm -f /tmp/kc-*
EACH=1 WAYS='as it is' bash "$TOOLS/go.sh" pad -i klibcost
for f in $(ls -S /tmp/kc-*.txt | head -2); do n=$(basename "$f" .txt); python3 "$TOOLS/tree.py" "$f" 1 > "$OUT/$n-tree.txt" 2>&1; python3 "$TOOLS/tree.py" "$f" 1 incl 260 > "$OUT/$n-incl.txt" 2>&1; done
bash "$TOOLS/go.sh" pad pdfpack pdf frames home glass
uptime
