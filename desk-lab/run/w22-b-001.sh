# the background task by itself: the program closed, nothing but Windows starts the look (every quarter of an hour)
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
while [ ! -f "$DESK/out/a-003/exit.txt" ]; do sleep 2; done
python "$(cygpath -w "$TOOLS/news.py")" 8091 > "$OUT/news.txt" 2>&1 &
S=$!; sleep 1; python "$(cygpath -w "$TOOLS/state.py")" http://127.0.0.1:8091/news
for i in $(seq 1 240); do grep -q asked "$OUT/news.txt" && break; sleep 5; done
sleep 3; w look notification; cat "$OUT/news.txt" "$APPDATA/Khizana/news-state.json"; echo; w who; w task
sleep 20; w who; kill $S
