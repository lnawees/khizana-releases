export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
BUILD=23 bash "$TOOLS/win-build.sh"
w install "$(cygpath -w "$(ls "$DESK"/pkg/Khizana-*-23-store.msix)")"
