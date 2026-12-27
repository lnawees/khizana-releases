# Windows: the website's own program (1.1.0) ended while it fills the whole screen: how it opens the next time
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "$1: $(js 'const w = window.__TAURI__.window.getCurrentWindow(); const p = await w.outerPosition(), s = await w.outerSize(); return [p.x, p.y, s.width, s.height].join(", ") + " | " + innerWidth + "x" + innerHeight + " | max " + await w.isMaximized() + " | full " + await w.isFullscreen() + " | " + document.body.className')"; }
kept() { echo "kept: $(tr -d ' \r\n' < "$APPDATA/org.khizanalibrary.app/.window-state.json")"; }
X="$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"
w site; w port 9333; w openx "$X"; sleep 4; w place 160 60 1300,860; sleep 1; now "placed"
js 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; S.welcome = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return S.view'
sleep 3; w key '{F11}'; sleep 2; now "whole"; w look 1-whole; w key '%{F4}'; sleep 3; w who; kept
w openx "$X"; sleep 5; now "opened after it was ended whole"; w look 2-opened
w key '{F11}'; sleep 2; now "F11"; w key '{F11}'; sleep 2; now "F11 again"; w look 3-after
w key '%{F4}'; sleep 3; kept
