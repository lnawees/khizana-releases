# Windows: the website's own program (1.1.0): the system's own keys (Alt+F4, Alt+Space) while something of Khizana's lies over the page
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
over() { js 'const { S } = await import("/js/state.js"); return (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : document.querySelector(".bigcov") ? "a cover" : S.dialog ? "window " + S.dialog.kind : "nothing") + " over " + S.view + " | keys " + document.hasFocus()'; }
ends() { w key '%{F4}'; sleep 3; if tasklist //FI "IMAGENAME eq Khizana.exe" | grep -qi khizana; then echo "Alt+F4: STILL RUNNING"; else echo "Alt+F4: ended"; fi; }
X="$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"
w site; w port 9333; w openx "$X"; sleep 5; w place 160 60 1300,860; sleep 1; echo "1: $(over)"; w look 1-first; ends
w openx "$X"; sleep 5; js 'const { S, store } = await import("/js/state.js"); store.set("welcomed", true); const U = await import("/js/usage.js"); U.setUsageName?.("Sam"); return 1'; w key '%{F4}'; sleep 2; w openx "$X"; sleep 6; echo "2: $(over)"; w look 2-tip; ends
w openx "$X"; sleep 5; w key '{ESC}'; sleep 1; js 'const { actions } = await import("/js/actions.js"); const el = document.createElement("button"); await actions.klib(el); return 1'; sleep 5; echo "3: $(over)"; w look 3-tip; ends
