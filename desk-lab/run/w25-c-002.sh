# Explorer's own menu with each way of being in it, and the Store's package on a double click
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ps() { env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -Command "[Console]::OutputEncoding=[Text.Encoding]::UTF8; $1"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
D="$DESK/pick"
tidy() { for p in OpenWith.exe notepad.exe msedge.exe firefox.exe chrome.exe Khizana.exe wmplayer.exe; do taskkill //im $p //f; done > /dev/null 2>&1; sleep 1; }
twice() { tidy; echo "== $1: double click on a.$2"; ps "Start-Process '$(cygpath -w "$D/a.$2")'"; sleep 6; ps "Get-Process | Where-Object { \$_.MainWindowTitle -and \$_.ProcessName -notin 'WindowsTerminal','explorer' } | ForEach-Object { '   ' + \$_.ProcessName + ' | ' + \$_.MainWindowTitle }; if (Get-Process OpenWith -ErrorAction SilentlyContinue) { '   ASKED (OpenWith.exe runs)' }"; w look "$3"; }
menu() { tidy; explorer.exe "/select,$(cygpath -w "$D/a.$1")"; sleep 5; w key '+{F10}'; sleep 2; w look "$2-menu"; w key 'h'; sleep 2; w look "$2-openwith"; w key '{ESC}'; w key '{ESC}'; w key '{ESC}'; w key '%{F4}'; sleep 1; }
cat > "$DESK/reg.py" <<'PY'
import winreg as r, sys, ctypes
K = r'Software\Classes'; C = r.HKEY_CURRENT_USER
kinds = '.pdf .docx .doc .epub .rtf .odt .txt .htm .html'.split()
def drop(p):
    try:
        with r.OpenKey(C, p) as k: subs = [r.EnumKey(k, i) for i in range(r.QueryInfoKey(k)[0])]
        for s in subs: drop(p + '\\' + s)
        r.DeleteKey(C, p)
    except OSError as e: print(p, e)
if sys.argv[1] == 'list':
    for x in kinds: r.CreateKey(C, K + '\\' + x + r'\OpenWithList\Khizana.exe')
else:
    for x in kinds: drop(K + '\\' + x + r'\OpenWithList\Khizana.exe')
    drop(K + r'\Applications\Khizana.exe')
ctypes.windll.shell32.SHChangeNotify(0x08000000, 0, None, None)
PY
echo "######## A: SupportedTypes alone"; ls "$LOCALAPPDATA/Khizana" | head -3
menu pdf A-pdf
echo "######## B: and OpenWithList of each kind"; python "$(cygpath -w "$DESK/reg.py")" list; sleep 2; ow list .pdf,.html,.epub | grep -E '^\.|خزانة|hizana'; ow default .pdf,.html,.epub,.docx,.txt
menu pdf B-pdf; menu html B-html; twice B pdf B-pdf-twice; twice B html B-html-twice
echo "######## C: the Store's package alone"; python "$(cygpath -w "$DESK/reg.py")" drop; w offsite; w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")"; sleep 2; ow list .pdf,.html,.epub | grep -E '^\.|خزانة|hizana'; ow default .pdf,.html,.epub,.docx,.txt
twice C pdf C-pdf-twice; twice C html C-html-twice; menu pdf C-pdf
