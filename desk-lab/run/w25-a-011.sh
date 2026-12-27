# Windows: the window's place and size with the new package: what 1.1.0 left behind, the whole screen and back, ended while it fills the screen, and maximised
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const w = window.__TAURI__.window.getCurrentWindow(); const p = await w.outerPosition(), s = await w.outerSize(); return [p.x, p.y, s.width, s.height].join(", ") + " | " + innerWidth + "x" + innerHeight + " | max " + await w.isMaximized() + " | full " + await w.isFullscreen() + " | " + document.body.className')"; }
kept() { find "$APPDATA/org.khizanalibrary.app" "$LOCALAPPDATA/Packages/KhizanaLibrary.KhizanaLibrary_zfdfbthvpa2fy" -name ".window-state.json" 2>/dev/null | while read -r f; do echo "kept in ${f#$USERPROFILE}: $(tr -d ' \r\n' < "$f")"; done; }
X="$(cygpath -w "$LOCALAPPDATA/Khizana/Khizana.exe")"
w screen 1920 1080; sleep 2; w openx "$X"; sleep 5; now "1.1.0 opened"; w key '%{F4}'; sleep 3; kept
for i in $(seq 400); do [ -e "$OUT/../b-004/exit.txt" ] && break; sleep 3; done; P=$(ls "$DESK"/pkg/*-8-store.msix | head -1); echo "$P"
w install "$(cygpath -w "$P")"; w open; sleep 7; now "the new one, after 1.1.0 was ended whole"; w look 1-healed
js 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; S.welcome = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return S.view'
sleep 3; w place 160 60 1300,860; sleep 1; now "placed"; w key '{F11}'; sleep 2; now "whole"; w look 2-whole; w key '{F11}'; sleep 2; now "and back"
w key '{F11}'; sleep 2; w key '%{F4}'; sleep 3; kept; w open; sleep 7; now "opened after it was ended whole"; w look 3-opened
js 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); const { S } = await import("/js/state.js"); return S.view'; sleep 1; now "maximised"
w key '{F11}'; sleep 2; now "whole"; w key '%{F4}'; sleep 3; kept; w open; sleep 7; now "ended whole when it was maximised"
js 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1'; sleep 1; now "small again"; w close
