# Windows asks «Select an app …» of a kind a new program can open: does it on a double click too, and is there a way into the list without that question
until [ -f "$DESK/k-002/exit.txt" ] || [ -f "$DESK/../lab/k-002/exit.txt" ]; do sleep 1; [ $((i++)) -gt 60 ] && break; done
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ps() { env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -Command "[Console]::OutputEncoding=[Text.Encoding]::UTF8; $1"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
D="$DESK/pick"; mkdir -p "$D"; for k in txt htm html rtf epub docx xml; do echo '<html><body>1</body></html>' > "$D/a.$k"; done; cp "$DESK/كتب للتجربة/مطبوع.pdf" "$D/a.pdf"; ls "$D"
tidy() { for p in OpenWith.exe notepad.exe msedge.exe firefox.exe chrome.exe Khizana.exe wmplayer.exe; do taskkill //im $p //f; done > /dev/null 2>&1; sleep 1; }
twice() { tidy; echo "== $1: double click on a.$2"; ps "Start-Process '$(cygpath -w "$D/a.$2")'"; sleep 6; ps "Get-Process | Where-Object { \$_.MainWindowTitle -and \$_.ProcessName -ne 'WindowsTerminal' } | ForEach-Object { '   ' + \$_.ProcessName + ' | ' + \$_.MainWindowTitle }; if (Get-Process OpenWith -ErrorAction SilentlyContinue) { '   ASKED (OpenWith.exe runs)' }"; w look "$3"; }
gone() { MSYS2_ARG_CONV_EXCL='*' reg query 'HKCU\Software\Classes\org.khizanalibrary.app.book' > /dev/null 2>&1 && echo "still registered" || echo "not registered"; }
tidy
echo "######## as it stands (registered by the kinds' own lists)"; gone; twice "with Khizana" pdf 1-pdf; twice "with Khizana, once more" pdf 2-pdf-again; twice "with Khizana" html 3-html
echo "######## taken away"; w offsite; gone; twice "without Khizana" htm 4-htm-without; twice "without Khizana" rtf 5-rtf-without
echo "######## by the program's own entry alone (Applications)"
X="$LOCALAPPDATA/Khizana"; mkdir -p "$X"; cp "$DESK/pkg/site.exe" "$X/Khizana.exe" 2>/dev/null
ps "Start-Process '$(cygpath -w "$DESK/pkg/site.exe")' -ArgumentList '/S' -Wait"
python - <<'PY'
import winreg as r, os
K = r'Software\Classes'
def drop(p):
    try:
        with r.OpenKey(r.HKEY_CURRENT_USER, p) as k: subs = [r.EnumKey(k, i) for i in range(r.QueryInfoKey(k)[0])]
        for s in subs: drop(p + '\\' + s)
        r.DeleteKey(r.HKEY_CURRENT_USER, p)
    except OSError as e: print(p, e)
drop(K + r'\org.khizanalibrary.app.book')
kinds = '.pdf .docx .doc .epub .rtf .odt .txt .htm .html'.split()
for x in kinds:
    try:
        with r.OpenKey(r.HKEY_CURRENT_USER, K + '\\' + x + r'\OpenWithProgids', 0, r.KEY_ALL_ACCESS) as k: r.DeleteValue(k, 'org.khizanalibrary.app.book')
    except OSError as e: print(x, e)
exe = os.path.join(os.environ['LOCALAPPDATA'], 'Khizana', 'Khizana.exe')
A = K + r'\Applications\Khizana.exe'
r.SetValue(r.HKEY_CURRENT_USER, A + r'\shell\open\command', r.REG_SZ, f'"{exe}" "%1"')
with r.CreateKey(r.HKEY_CURRENT_USER, A) as k: r.SetValueEx(k, 'FriendlyAppName', 0, r.REG_SZ, 'مكتبة خزانة')
with r.CreateKey(r.HKEY_CURRENT_USER, A + r'\SupportedTypes') as k:
    for x in kinds: r.SetValueEx(k, x, 0, r.REG_SZ, '')
import ctypes; ctypes.windll.shell32.SHChangeNotify(0x08000000, 0, None, None)
PY
gone; sleep 2; ow list .pdf,.txt,.html,.epub,.docx,.rtf | grep -E '^\.|خزانة|hizana'; ow default .pdf,.txt,.html,.epub,.docx,.rtf
twice "by its own entry" html 6-html-own; twice "by its own entry" txt 7-txt-own; twice "by its own entry" pdf 8-pdf-own; twice "by its own entry" epub 9-epub-own
tidy; ow open 'مكتبة خزانة' "$(cygpath -w "$D/a.txt")"; sleep 10; w look 10-open-own; w who
