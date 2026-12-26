# the look's notification, seen in Windows' own list of them, and its press
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-7-store.msix")"
w open; sleep 6; w close
python "$(cygpath -w "$TOOLS/news.py")" 8093 > "$OUT/news.txt" 2>&1 &
S=$!; sleep 1; python "$(cygpath -w "$TOOLS/state.py")" http://127.0.0.1:8093/news
w run news; sleep 7; w look 1-after; cat "$OUT/news.txt"
w win n; sleep 2; w look 2-list; w names Button | head -60
w press 'رسالة تجربة من مكتبة خزانة'; sleep 9; w look 3-pressed; w who
w close; kill $S
