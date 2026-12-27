# The website's copy, then the Store's: what «فتح باستخدام» offers before and after, files opened with it closed and open, one and several; awake; taken away
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ps() { env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -Command "$1"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; timeout 40 node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); const D = S.dialog; return JSON.stringify([S.view, D && { kind: D.kind, files: D.files, paths: D.paths, failed: D.failed }, "over " + (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : "-"), document.querySelector(".dialog, [role=dialog]")?.innerText.replace(/\s+/g, " ").slice(0, 200)])')"; }
calm() { js 'const { GUIDE_ID } = await import("/js/guide.js"); for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, guide: GUIDE_ID })) localStorage.setItem("khizana." + k, JSON.stringify(v)); return "calm"'; }
req() { echo "== asked of Windows, $1:"; powercfg //requests | tr -d '\r' | sed -n '/SYSTEM:/,/AWAYMODE:/p' | grep -v AWAYMODE; }
K=.pdf,.docx,.doc,.epub,.rtf,.odt,.txt,.htm,.html,.zip
D="$DESK/كتب للتجربة"; mkdir -p "$D"; f() { cygpath -w "$D/$1"; }
python - "$(cygpath -w "$D")" <<'PY'
import sys, os
d = sys.argv[1]
p = '\n\n'.join(f'الفصل {i}\nهذا نص للتجربة في الصفحة {i}، وفيه كلام يُقرأ ويُبحث فيه.' for i in range(1, 30))
for n in ('الكتاب الأول.txt', 'الكتاب الثاني.txt', 'كتاب ؛ (3).txt'): open(os.path.join(d, n), 'w', encoding='utf-8').write(n + '\n\n' + p)
open(os.path.join(d, 'صفحة.html'), 'w', encoding='utf-8').write(f'<html dir=rtl><meta charset=utf-8><title>كتاب من صفحة</title><h1>كتاب من صفحة</h1><p>{p}</p></html>')
PY
cp "$TOOLS/../../../rel/desk-lab/files/keys.pdf" "$D/مطبوع.pdf" 2>/dev/null || cp "$(find "$DESK/.." -name keys.pdf 2>/dev/null | head -1)" "$D/مطبوع.pdf"; ls -la "$D"
walk() { # name: the program's name in the list; $2: which copy
  ow open "$1" "$(f 'الكتاب الأول.txt')"; sleep 12; now "$2: a file opened, Khizana was closed and new"; w look "$2-1-first"; w who
  calm; w close; ow open "$1" "$(f 'الكتاب الأول.txt')"; sleep 9; now "$2: again, with the first questions answered"; w look "$2-2-closed"
  ow open "$1" "$(f 'الكتاب الثاني.txt')" "$(f 'كتاب ؛ (3).txt')"; sleep 4; now "$2: two more at once, Khizana open"; w look "$2-3-open"; w who
  ow open "$1" "$(f 'صفحة.html')"; ow open "$1" "$(f 'مطبوع.pdf')"; sleep 3; now "$2: a page and a print too"; w look "$2-4-kinds"
  js 'document.querySelector(".shinway[data-v=books]").click(); return "to the library"'; sleep 6; now "$2: added"; w look "$2-5-added"
  req "$2, nothing under way"
  js 'const { api } = await import("/js/api.js"); const r = await api("net_add_many", { site: "khizana", ids: Array.from({ length: 160 }, (_, i) => String(i + 1)) }); const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); return JSON.stringify(r).slice(0, 200)'; sleep 6; req "$2, books coming in"
  js 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"), { pollDownloads } = await import("/js/downloads.js"); const n = S.dl.jobs.filter((j) => !["done", "cancelled"].includes(j.state)).length; for (const j of S.dl.jobs) if (!["done", "cancelled"].includes(j.state)) await api("net_cancel", { id: j.id }).catch(() => 0); await pollDownloads(); return n + " still to come, called off"'; sleep 5
  js 'const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); const { S } = await import("/js/state.js"); return JSON.stringify([...new Set(S.dl.jobs.map((j) => j.state))])'; sleep 2; req "$2, all ended"
}
w port 9333
echo "######## the website's copy"
ps "Start-Process '$(cygpath -w "$DESK/pkg/site.exe")' -ArgumentList '/S' -Wait"; ls "$LOCALAPPDATA/Khizana" | head
export MSYS2_ARG_CONV_EXCL='*'
for k in 'HKCU\Software\Classes\org.khizanalibrary.app.book' 'HKCU\Software\Classes\.pdf\OpenWithProgids' 'HKCU\Software\Classes\.txt\OpenWithProgids'; do reg query "$k" /s; done
unset MSYS2_ARG_CONV_EXCL
python - <<'PY'
import winreg
print('the kind is called', winreg.QueryValue(winreg.HKEY_CURRENT_USER, r'Software\Classes\org.khizanalibrary.app.book'))
PY
ow default $K; ow list $K | grep -E '^\.|خزانة|hizana'
walk 'مكتبة خزانة' site
echo "--- Explorer's own menu"; explorer.exe "/select,$(f 'الكتاب الثاني.txt')"; sleep 5; w key '+{F10}'; sleep 2; w look site-6-menu; w key 'h'; sleep 2; w look site-7-openwith; w key '{ESC}'; w key '{ESC}'; w key '%{F4}'
w close; w offsite; ow list .pdf,.txt | grep -E '^\.|خزانة|hizana'; ow default $K; MSYS2_ARG_CONV_EXCL='*' reg query 'HKCU\Software\Classes\org.khizanalibrary.app.book' /s; MSYS2_ARG_CONV_EXCL='*' reg query 'HKCU\Software\Classes\.pdf\OpenWithProgids'
rm -rf "$LOCALAPPDATA/org.khizanalibrary.app" "$APPDATA/Khizana"
echo "######## the Store's copy"
w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")"; ow default $K; ow list $K | grep -E '^\.|خزانة|hizana'
walk 'مكتبة خزانة' store
explorer.exe "/select,$(f 'الكتاب الثاني.txt')"; sleep 5; w key '+{F10}'; sleep 2; w key 'h'; sleep 2; w look store-6-openwith; w key '{ESC}'; w key '{ESC}'; w key '%{F4}'
w close; w uninstall; ow list .pdf,.txt | grep -E '^\.|خزانة|hizana'; ow default $K
