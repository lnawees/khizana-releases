# The new installer, then the new package: no question at a double click, Khizana under «Choose another app» and then in the short menu, files opened with it closed and open, awake, taken away
export PYTHONIOENCODING=utf-8
until [ -f "$DESK/out/b-002/exit.txt" ]; do sleep 2; done
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ps() { env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -Command "[Console]::OutputEncoding=[Text.Encoding]::UTF8; $1"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; timeout 60 node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const D = S.dialog, L = await api("books", {}); return JSON.stringify([S.view, D && { kind: D.kind, files: D.files, paths: D.paths, failed: D.failed }, L.length + " books", "over " + (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : "-"), document.querySelector(".dialog, [role=dialog]")?.innerText.replace(/\s+/g, " ").slice(0, 260)])')"; }
calm() { js 'const { GUIDE_ID } = await import("/js/guide.js"); for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, guide: GUIDE_ID })) localStorage.setItem("khizana." + k, JSON.stringify(v)); return "calm"'; }
req() { echo "== asked of Windows, $1:"; powercfg //requests | tr -d '\r' | sed -n '/SYSTEM:/,/AWAYMODE:/p' | grep -v AWAYMODE; }
tidy() { for p in OpenWith.exe notepad.exe msedge.exe firefox.exe chrome.exe wmplayer.exe; do taskkill //im $p //f; done > /dev/null 2>&1; sleep 1; }
click2() { echo "== $1: double click on a.$2"; ps "Start-Process '$(cygpath -w "$P/a.$2")'"; sleep ${3:-6}; ps "Get-Process | Where-Object { \$_.MainWindowTitle -and \$_.ProcessName -notin 'WindowsTerminal','explorer' } | ForEach-Object { '   ' + \$_.ProcessName + ' | ' + \$_.MainWindowTitle }; if (Get-Process OpenWith -ErrorAction SilentlyContinue) { '   ASKED' }"; }
reg_() { MSYS2_ARG_CONV_EXCL='*' reg query "$@" 2>&1; }
menu() { tidy; explorer.exe "/select,$(cygpath -w "$P/a.$1")"; sleep 8; w key '+{F10}'; sleep 2; w key 'h'; sleep 2; w look "$2"; w key '{ESC}'; w key '{ESC}'; w key '{ESC}'; w key '%{F4}'; sleep 1; }
K=.pdf,.docx,.doc,.epub,.rtf,.odt,.txt,.htm,.html,.zip; APPKEY='HKCU\Software\Classes\Applications\Khizana.exe'
D="$DESK/كتب للتجربة"; P="$DESK/pick"; mkdir -p "$D" "$P"; f() { cygpath -w "$D/$1"; }
python - "$(cygpath -w "$D")" "$(cygpath -w "$P")" <<'PY'
import sys, os, zipfile, shutil
d, q = sys.argv[1:3]
p = '\n\n'.join(f'الفصل {i}\nهذا نص للتجربة في الصفحة {i}، وفيه كلام يُقرأ ويُبحث فيه.' for i in range(1, 30))
for n in ('الكتاب الأول.txt', 'الكتاب الثاني.txt', 'كتاب ؛ (3).txt', 'الرابع & الأخير.txt'): open(os.path.join(d, n), 'w', encoding='utf-8').write(n + '\n\n' + p)
open(os.path.join(d, 'صفحة.html'), 'w', encoding='utf-8').write(f'<html dir=rtl><meta charset=utf-8><title>كتاب من صفحة</title><h1>كتاب من صفحة</h1><p>{p}</p></html>')
e = os.path.join(q, 'a.epub')
with zipfile.ZipFile(e, 'w') as z:
    z.writestr('mimetype', 'application/epub+zip', zipfile.ZIP_STORED)
    z.writestr('META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="o.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
    z.writestr('o.opf', '<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="2.0" unique-identifier="i"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>كتاب EPUB للتجربة</dc:title><dc:creator>مؤلف</dc:creator><dc:language>ar</dc:language><dc:identifier id="i">x</dc:identifier></metadata><manifest><item id="c" href="c.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c"/></spine></package>')
    z.writestr('c.xhtml', '<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" dir="rtl"><head><title>كتاب</title></head><body><h1>الفصل الأول</h1>' + ''.join(f'<p>هذه فقرة رقم {i} للتجربة.</p>' for i in range(60)) + '</body></html>')
shutil.copy(e, os.path.join(d, 'كتاب EPUB.epub'))
PY
ls -la "$D" "$P"
come() { # name; how a file is opened with it
  opens "$(f 'الكتاب الأول.txt')"; sleep 12; now "$1: a file opened, Khizana was closed and new"; w look "$1-1-first"; w who | grep -c "^Id"
  calm; w close; opens "$(f 'الكتاب الأول.txt')"; sleep 9; now "$1: again, with the first questions answered"; w look "$1-2-closed"
  opens "$(f 'الكتاب الثاني.txt')"; opens "$(f 'كتاب ؛ (3).txt')"; opens "$(f 'الرابع & الأخير.txt')"; sleep 3; now "$1: three more, Khizana open"; w look "$1-3-open"; w who | grep -c "^Id"
  js 'document.querySelector(".shinway[data-v=books]").click(); return "to the library"'; sleep 6; now "$1: added"; w look "$1-4-added"
  opens "$(f 'صفحة.html')"; opens "$(f 'كتاب EPUB.epub')"; sleep 3; now "$1: a page and an EPUB"; w look "$1-5-kinds"; js 'document.querySelector(".shinway[data-v=books]").click(); return 1'; sleep 5; now "$1: added too"
}
awake() {
  req "$1, nothing under way"
  js 'const { api } = await import("/js/api.js"); const r = await api("net_add_many", { site: "khizana", ids: Array.from({ length: 160 }, (_, i) => String(i + 1)) }); const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); return JSON.stringify(r).slice(0, 120)'; sleep 6; req "$1, books coming in"
  js 'const { api } = await import("/js/api.js"); const n = await api("net_act_all", { action: "cancel" }); const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); return n + " called off"'; sleep 7
  js 'const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); const { S } = await import("/js/state.js"); return JSON.stringify([...new Set(S.dl.jobs.map((j) => j.state))])'; sleep 2; req "$1, all ended"
}
w port 9333; tidy; w close; w offsite; w uninstall; rm -rf "$LOCALAPPDATA/org.khizanalibrary.app" "$APPDATA/Khizana"; reg_ delete "$APPKEY" /f; ow default $K
echo "######## the website's copy"
ps "Start-Process '$(cygpath -w "$DESK/pkg/site.exe")' -ArgumentList '/S' -Wait"; reg_ query "$APPKEY" /s; reg_ query 'HKCU\Software\Classes\.pdf' /s; ow default $K; ow list $K | grep -E '^\.|خزانة|hizana'
click2 'after it is there' pdf; click2 'after it is there' htm; tidy
E="$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"; opens() { ps "Start-Process '$E' -ArgumentList '\"$1\"'"; }
come site; awake site; w close
menu pdf site-6-menu; w offsite; echo "after it is taken away:"; reg_ query "$APPKEY" /s; ow list .pdf,.txt | grep -E '^\.|خزانة|hizana'; ow default $K
rm -rf "$LOCALAPPDATA/org.khizanalibrary.app" "$APPDATA/Khizana"
echo "######## the Store's copy"
w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")"; ow default $K; ow list $K | grep -E '^\.|خزانة|hizana'
click2 'the package is there' pdf; click2 'the package is there' htm; tidy; click2 'the package is there' epub 14; w look store-1-epub; now 'the EPUB a double click opened'; taskkill //im OpenWith.exe //f 2>/dev/null
calm; w close; click2 'its first questions answered' epub 12; w look store-2-epub; now 'the EPUB again'; js 'document.querySelector(".shinway[data-v=books]")?.click(); return 1'; sleep 6; now 'added'
awake store; menu epub store-3-menu; w close; w uninstall; ow list .epub,.pdf | grep -E '^\.|خزانة|hizana'; ow default $K
