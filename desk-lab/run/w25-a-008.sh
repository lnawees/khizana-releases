# the website's program taken away beside the Store's: the library, the links and the look stay the Store's; the notification pressed
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w offsite; w books; w tasks
w link 'khizana://book/1513/1/10'; sleep 10; w look 1-link; w who; w close
python "$(cygpath -w "$TOOLS/news.py")" 8095 > "$OUT/news.txt" 2>&1 &
S=$!; sleep 1; python "$(cygpath -w "$TOOLS/state.py")" http://127.0.0.1:8095/news
w run news; sleep 7; cat "$OUT/news.txt"; w win n; w look 2-list
w click 1740 262; sleep 9; w look 3-pressed; w who
w close; kill $S
w port 9333; w open; sleep 6; w views; curl -s -m 5 http://127.0.0.1:9333/json | head -40; w close
