. "$TOOLS/mac/mac.sh"
# the window's size after the whole screen is left (build 24): sized by the system, by hand at its corner, by our button and by the green one
now() { echo "$1: window $(win) | $(echo 'const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "max " + await w.isMaximized(), "full " + await w.isFullscreen(), document.body.className].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
calm() { echo "const { setCalm } = await import('/js/reader.js'); setCalm($1); return 1" | page > /dev/null; sleep 3; }
ear; down; APP="$DESK/app-24/Khizana.app"; up; sleep 1.5
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null
now "as it opened"
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return S.view' | T=60 page; sleep 2
calm true; now "1 whole"; calm false; now "1 left (as it opened)"
place 1440 860; sleep 1; now "2 sized 1440x860"; calm true; now "2 whole"; calm false; now "2 left"
place 1100 760; sleep 1; now "3 sized 1100x760"; hand drag 1099 790 1300 850; sleep 1; now "3 pulled at its corner"; calm true; calm false; now "3 left"
place 1300 820; sleep 1; hand key ctrl+cmd+f; sleep 3; now "4 the system's own keys: whole"; hand key ctrl+cmd+f; sleep 3; now "4 left"
place 1300 820; sleep 1; calm true; hand key esc; sleep 3; now "5 left by Esc"
date -u +%T
