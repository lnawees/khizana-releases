# A reader who chose a program for a kind long ago: does Windows ask them too, once a new one can open it; and the quiet way's place in the menu
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
ps() { env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -Command "[Console]::OutputEncoding=[Text.Encoding]::UTF8; $1"; }
ow() { echo "--- openwith $1 $2"; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/openwith.ps1")" "$@"; }
D="$DESK/pick"
tidy() { for p in OpenWith.exe notepad.exe msedge.exe firefox.exe chrome.exe Khizana.exe wmplayer.exe; do taskkill //im $p //f; done > /dev/null 2>&1; sleep 1; }
click2() { echo "== $1: double click on a.$2"; ps "Start-Process '$(cygpath -w "$D/a.$2")'"; sleep 6; ps "Get-Process | Where-Object { \$_.MainWindowTitle -and \$_.ProcessName -notin 'WindowsTerminal','explorer' } | ForEach-Object { '   ' + \$_.ProcessName + ' | ' + \$_.MainWindowTitle }; if (Get-Process OpenWith -ErrorAction SilentlyContinue) { '   ASKED' }"; }
chosen() { MSYS2_ARG_CONV_EXCL='*' reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\FileExts\\.$1\\UserChoice" 2>&1 | grep -E 'ProgId|ERROR'; }
menu() { tidy; explorer.exe "/select,$(cygpath -w "$D/a.$1")"; sleep 9; w key '+{F10}'; sleep 2; w key 'h'; sleep 2; w look "$2"; w key '{ESC}'; w key '{ESC}'; w key '{ESC}'; w key '%{F4}'; sleep 1; }
echo "######## Edge chosen for good, while the Store's copy is there"; tidy; chosen pdf; chosen html; chosen txt; chosen docx
click2 'before' pdf; w click 859 822; sleep 5; w look 1-always; chosen pdf; tidy; click2 'chosen for good' pdf
w uninstall; tidy; click2 'the copy taken away' pdf; w install "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")"; sleep 3; tidy; click2 'the copy put there anew, Edge chosen before' pdf; w look 2-anew; chosen pdf; w uninstall
echo "######## the quiet way"; ps "Start-Process '$(cygpath -w "$DESK/pkg/site.exe")' -ArgumentList '/S' -Wait"
cat > "$DESK/quiet.py" <<'PY'
import winreg as r, os, ctypes
K = r'Software\Classes'; C = r.HKEY_CURRENT_USER; kinds = '.pdf .docx .doc .epub .rtf .odt .txt .htm .html'.split()
def drop(p):
    try:
        with r.OpenKey(C, p) as k: subs = [r.EnumKey(k, i) for i in range(r.QueryInfoKey(k)[0])]
        for s in subs: drop(p + '\\' + s)
        r.DeleteKey(C, p)
    except OSError as e: print(p, e)
drop(K + r'\org.khizanalibrary.app.book')
for x in kinds:
    try:
        with r.OpenKey(C, K + '\\' + x + r'\OpenWithProgids', 0, r.KEY_ALL_ACCESS) as k: r.DeleteValue(k, 'org.khizanalibrary.app.book')
    except OSError as e: print(x, e)
exe = os.path.join(os.environ['LOCALAPPDATA'], 'Khizana', 'Khizana.exe'); A = K + r'\Applications\Khizana.exe'
r.SetValue(C, A + r'\shell\open\command', r.REG_SZ, f'"{exe}" "%1"')
with r.CreateKey(C, A) as k: r.SetValueEx(k, 'FriendlyAppName', 0, r.REG_SZ, 'مكتبة خزانة')
with r.CreateKey(C, A + r'\SupportedTypes') as k:
    for x in kinds: r.SetValueEx(k, x, 0, r.REG_SZ, '')
ctypes.windll.shell32.SHChangeNotify(0x08000000, 0, None, None)
PY
python "$(cygpath -w "$DESK/quiet.py")"; sleep 2; ow list .pdf,.docx,.htm | grep -E '^\.|خزانة|hizana'
menu pdf 3-quiet-pdf; menu htm 4-quiet-htm; menu docx 5-quiet-docx; tidy; click2 quiet pdf; tidy; click2 quiet htm; tidy; click2 quiet docx; w look 6-quiet-docx-twice; tidy
