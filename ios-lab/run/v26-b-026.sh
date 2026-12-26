# «الكتب»: the drawn covers' letters packed into a picture in the page (as it is), and beside it, by a worker
WAYS='beside|as it is' bash "$TOOLS/go.sh" pad klibcost
f=$(ls -t /tmp/kc-*.txt | head -1); python3 "$TOOLS/tree.py" "$f" 1.5 > "$OUT/tree.txt" 2>&1; python3 "$TOOLS/tree.py" "$f" 1.5 incl 170 > "$OUT/incl.txt" 2>&1
uptime
