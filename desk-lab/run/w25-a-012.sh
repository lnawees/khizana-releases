# Windows: a book read maximised, taken to the whole screen, ended there (Alt+F4), opened again: maximised, in the book
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@" > /dev/null; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); const w = window.__TAURI__.window.getCurrentWindow(); const p = await w.outerPosition(), s = await w.outerSize(); return [p.x, p.y, s.width, s.height].join(", ") + " | " + innerWidth + "x" + innerHeight + " | max " + await w.isMaximized() + " | full " + await w.isFullscreen() + " | " + S.view + " " + S.reader?.idx + " | keys " + document.hasFocus()')"; }
kept() { echo "kept: $(tr -d ' \r\n' < "$APPDATA/org.khizanalibrary.app/.window-state.json")"; }
w open; sleep 6
js 'const { S, store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); store.set("firsts", { off: 1 }); S.dialog = null; S.welcome = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); const w = window.__TAURI__.window.getCurrentWindow(); if (await w.isMaximized()) await w.toggleMaximize(); return S.view'
sleep 3; w place 200 80 1300,860; sleep 1; js 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1'; sleep 1.5; now "maximised"
w key '{F11}'; sleep 2; now "whole"; w look 1-whole; w key '{F11}'; sleep 2; now "and back"; w key '{LEFT}'; sleep 1.5; now "← pressed"
w key '{F11}'; sleep 2; w key '%{F4}'; sleep 3; kept; w open; sleep 7; now "ended whole when it was maximised"; w look 2-opened
js 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1'; sleep 1.5; now "small again"
w key '{F11}'; sleep 2; now "whole"; w key '{ESC}'; sleep 2; now "left by Esc"; w key '{F11}'; sleep 2; w key '%{F4}'; sleep 3; kept; w open; sleep 7; now "ended whole"; w look 3-opened; w close; kept
