# the raw samples of the page's process, the main thread's part
for f in /tmp/kc-*.txt /tmp/fk-down-*.txt; do [ -s "$f" ] || continue; echo "== $f $(wc -l < "$f")"; /usr/bin/grep -n "Thread_" "$f" | cut -c1-160 | head -40; done
f=$(ls -t /tmp/kc-*.txt | head -1); cp "$f" "$OUT/raw-klib.txt" 2>/dev/null || true
g=$(ls -t /tmp/fk-down-*.txt | head -1); cp "$g" "$OUT/raw-down.txt" 2>/dev/null || true
ls -la "$OUT"
