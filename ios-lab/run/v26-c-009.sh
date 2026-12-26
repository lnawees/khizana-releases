# the raw samples in short: what the page's main thread did
f=$(ls -t /tmp/kc-*.txt | head -1); g=$(ls -t /tmp/fk-down-*.txt | head -1); h=$(ls -t /tmp/fk-up-*.txt | head -1)
for x in "$f" "$g" "$h"; do n=$(basename "$x" .txt); python3 "$TOOLS/tree.py" "$x" 1.5 > "$OUT/$n-tree.txt" 2>&1; python3 "$TOOLS/tree.py" "$x" 1.5 incl 170 > "$OUT/$n-incl.txt" 2>&1; python3 "$TOOLS/tree.py" "$x" 1.5 self > "$OUT/$n-self.txt" 2>&1; done
ls -la "$OUT"
