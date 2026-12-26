# Microsoft's own checks of a package (Windows App Certification Kit)
K='/c/Program Files (x86)/Windows Kits/10/App Certification Kit'
ls "$K" 2>/dev/null | head -20
[ -x "$K/appcert.exe" ] || { echo "no kit here"; ls '/c/Program Files (x86)/Windows Kits/10'; exit 3; }
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
w uninstall
cd "$K" && ./appcert.exe reset
date -u; time ./appcert.exe test -appxpackagepath "$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")" -reportoutputpath "$(cygpath -w "$OUT/wack.xml")"
echo "ended with $?"; date -u; ls -la "$OUT"
