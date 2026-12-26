set -x
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
# the package signed
env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win-sign.ps1")" -Folder "$(cygpath -w "$DESK/pkg")"
# a reader of the website's version: a library is there already
mkdir -p "$APPDATA/Khizana" && cp "$DESK/rel/desk-lab/files/library.sqlite" "$APPDATA/Khizana/library.sqlite"
w books
P=$(cygpath -w "$DESK/pkg/Khizana-1.1.0-store.msix")
w install "$P" && w open; sleep 12; w look 1-open; w who; w files; w books
w close; sleep 2; w files
