# «الكتب»: what is left when the letters are packed beside the page (the app as it was, the packing put in by hand)
rm -f /tmp/kc-*
EACH=1 WAYS='beside' bash "$TOOLS/go.sh" pad klibcost
for f in $(ls -S /tmp/kc-*.txt | head -2); do n=$(basename "$f" .txt); python3 "$TOOLS/tree.py" "$f" 1 > "$OUT/$n-tree.txt" 2>&1; python3 "$TOOLS/tree.py" "$f" 1 incl 260 > "$OUT/$n-incl.txt" 2>&1; done
uptime
