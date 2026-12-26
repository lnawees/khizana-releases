set -x
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w screen 1920 1080; w task on
w open; sleep 3; w place 160 60 1500,940; sleep 1
# the first screen: a name, «متابعة»
w click 910 440; w type "تجربة"; w key "{ENTER}"; sleep 3; w look 1-home
w inside "$(cygpath -w "$TOOLS/inside.ps1")" "$(cygpath -w "$OUT/inside.txt")"
w files | grep -v EBWeb
cat "$APPDATA/Khizana/news-state.json"; echo
w close
# the look for «الإشعارات» with the program closed, asked at once: this machine's own server answers it
python "$(cygpath -w "$TOOLS/news.py")" 8090 > "$OUT/news.txt" 2>&1 &
sleep 1
python - <<'P'
import json, os
f = os.path.join(os.environ['APPDATA'], 'Khizana', 'news-state.json'); s = json.load(open(f, encoding='utf-8')); s['url'] = 'http://127.0.0.1:8090/news'; json.dump(s, open(f, 'w', encoding='utf-8'), ensure_ascii=False); print(s)
P
w run --news; sleep 4; w look 2-notification; cat "$APPDATA/Khizana/news-state.json"; echo; cat "$OUT/news.txt"
# a book's link with the program closed, then open
w link "khizana://book/1513/1/10"; sleep 14; w look 3-link; w who
w link "khizana://book/1513/1/20"; sleep 6; w look 4-link-again
w close
