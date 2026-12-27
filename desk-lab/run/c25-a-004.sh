# Windows: how long Khizana takes to end by Alt+F4 in a book, and after Windows' own search in the page (Ctrl+F) was opened and closed there
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); return [S.view, "window " + (S.dialog?.kind ?? "-"), "over " + (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : "-"), "page " + (S.reader?.idx ?? "-"), "keys " + document.hasFocus(), "at " + document.activeElement?.tagName + "." + document.activeElement?.className].join(" | ")')"; }
pid() { env -u PSModulePath powershell -NoProfile -Command '(Get-Process Khizana -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Id) of " + $_.StartTime.ToString("HH:mm:ss") }) -join ", "' | tr -d '\r'; }
ends() { local t0=$(date +%s%N); w key '%{F4}' > /dev/null; for i in $(seq 40); do tasklist //FI "IMAGENAME eq Khizana.exe" | grep -qi khizana || { echo "Alt+F4: ended after $(( ($(date +%s%N) - t0) / 1000000 )) ms"; return; }; sleep 0.2; done; echo "Alt+F4: STILL RUNNING after 8 s: $(pid)"; }
echo "running: $(pid)"; now "as it was left"; ends
w open > /dev/null; sleep 7; echo "running: $(pid)"; now "opened"; ends
w open > /dev/null; sleep 7; echo "running: $(pid)"; now "opened"; w key '^f' > /dev/null; sleep 1; now "Ctrl+F"; w key '{ESC}' > /dev/null; sleep 1; now "Esc"; ends
w open > /dev/null; sleep 7; echo "running: $(pid)"; w key '^f' > /dev/null; sleep 1; now "Ctrl+F"; ends
w open > /dev/null; sleep 7; echo "running: $(pid)"; js 'const { goHome } = await import("/js/library.js"); return typeof goHome'; now "opened"; w close
