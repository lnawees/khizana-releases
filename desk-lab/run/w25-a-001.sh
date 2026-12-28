# The website's copy: what «فتح باستخدام» offers before and after it, files opened with it closed and open, one and several; awake; taken away
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); const D = S.dialog; return JSON.stringify([S.view, D && { kind: D.kind, files: D.files, paths: D.paths, failed: D.failed }, "over " + (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : "-"), document.querySelector(".dialog, [role=dialog]")?.innerText.replace(/\s+/g, " ").slice(0, 300)])')"; }
K=.pdf,.docx,.doc,.epub,.rtf,.odt,.txt,.htm,.html,.zip
until [ -f "$DESK/pkg/ready" ]; do sleep 5; done
w screen 1920 1080; w port 9333
ow default $K; ow list .pdf,.txt,.epub
"$DESK/pkg/site.exe" /S; sleep 3; ls -la "$LOCALAPPDATA/Khizana" | head
echo "--- the registry"; for k in 'HKCU\Software\Classes\org.khizanalibrary.app.book' 'HKCU\Software\Classes\.pdf\OpenWithProgids' 'HKCU\Software\Classes\.txt\OpenWithProgids'; do MSYS2_ARG_CONV_EXCL='*' reg query "$k" /s; done
python - <<'PY'
import os
k = r'Software\Classes\org.khizanalibrary.app.book'
import winreg
print(repr(winreg.QueryValue(winreg.HKEY_CURRENT_USER, k)))
PY
ow default $K; ow list $K
D="$DESK/كتب للتجربة"; mkdir -p "$D"
python - "$(cygpath -w "$D")" <<'PY'
import sys, os
d = sys.argv[1]
p = '\n\n'.join(f'الفصل {i}\nهذا نص للتجربة في الصفحة {i}، وفيه كلام يُقرأ ويُبحث فيه.' for i in range(1, 30))
for n in ('الكتاب الأول.txt', 'الكتاب الثاني.txt', 'كتاب | (3).txt'.replace('|', '؛')): open(os.path.join(d, n), 'w', encoding='utf-8').write(n + '\n\n' + p)
open(os.path.join(d, 'صفحة.html'), 'w', encoding='utf-8').write(f'<html dir=rtl><meta charset=utf-8><title>كتاب من صفحة</title><h1>كتاب من صفحة</h1><p>{p}</p></html>')
PY
cp "$TOOLS/../files/keys.pdf" "$D/مطبوع.pdf"; ls -la "$D"
NAME='مكتبة خزانة'; f() { cygpath -w "$D/$1"; }
ow open "$NAME" "$(f 'الكتاب الأول.txt')"; sleep 12; now "a file opened, Khizana was closed and new"; w look 1-first
w who
js 'const { store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); store.set("welcomed", true); store.set("usage", { off: true }); return 1'
w close; ow open "$NAME" "$(f 'الكتاب الأول.txt')"; sleep 9; now "again, with the first questions answered"; w look 2-closed
ow open "$NAME" "$(f 'الكتاب الثاني.txt')" "$(f 'كتاب ؛ (3).txt')"; sleep 4; now "two more at once, Khizana open"; w look 3-open; w who
ow open "$NAME" "$(f 'صفحة.html')"; ow open "$NAME" "$(f 'مطبوع.pdf')"; sleep 3; now "a page and a print too"; w look 4-kinds
