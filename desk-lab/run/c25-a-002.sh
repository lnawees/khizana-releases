# Windows: the new package: Alt+F4 while the first question, a tip or a cover lies over the page
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
over() { js 'const { S } = await import("/js/state.js"); return (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".bigcov") ? "a cover" : document.querySelector(".fst-layer") ? "a tip" : S.dialog ? "window " + S.dialog.kind : "nothing") + " over " + S.view + " | keys " + document.hasFocus()'; }
ends() { w key '%{F4}'; sleep 3; if tasklist //FI "IMAGENAME eq Khizana.exe" | grep -qi khizana; then echo "Alt+F4: STILL RUNNING"; else echo "Alt+F4: ended"; fi; }
for i in $(seq 400); do [ -e "$OUT/../b-001/exit.txt" ] && break; sleep 3; done; P=$(ls "$DESK"/pkg/*-9-store.msix | head -1); echo "$P"
w install "$(cygpath -w "$P")"; w open; sleep 8; echo "1: $(over)"; w look 1-first
js 'const { S, store } = await import("/js/state.js"); store.set("welcomed", true); const U = await import("/js/usage.js"); U.setUsageName?.("Sam"); store.set("firsts", {}); return 1'; ends
w open; sleep 8; echo "2: $(over)"; w look 2-tip; w key '%'; sleep 1; w key '{ESC}'; sleep 1; echo "(Esc: $(over))"
js 'const { S, store } = await import("/js/state.js"); store.set("firsts", {}); return 1'; w key '%{F4}'; sleep 3; w open; sleep 8; echo "3: $(over)"; ends
w open; sleep 8; w key '{ESC}'; sleep 1; js 'const { S } = await import("/js/state.js"); S.dialog = null; const { openBigCover } = await import("/js/bigcover.js"); openBigCover([{ id: "n1", title: "كتاب" }, { id: "n2", title: "كتاب آخر" }], 0); return 1'; sleep 1; echo "4: $(over)"; ends
