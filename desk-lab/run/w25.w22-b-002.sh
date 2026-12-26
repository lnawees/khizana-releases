export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
BUILD=21 bash "$TOOLS/win-build.sh"
w install "$(cygpath -w "$(ls "$DESK"/pkg/Khizana-*-21-store.msix)")"
