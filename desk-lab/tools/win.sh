#!/bin/bash
# win.sh <step> … : one step of win.ps1; look <name>: the screen now, into $OUT; books: what the library holds.
case "$1" in
  look) env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/look.ps1")" -File "$(cygpath -w "$OUT/$2.png")";;
  books) python "$(cygpath -w "$TOOLS/books.py")" "$(cygpath -w "$APPDATA/Khizana/library.sqlite")";;
  *) env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win.ps1")" "$@";;
esac
