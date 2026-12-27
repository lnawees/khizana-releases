. "$TOOLS/mac/mac.sh"
# build 30: the same in short, with a window moved the moment before the end, the whole screen by our own button, and the first start of all (nothing kept)
now() { echo "$1: window $(win) | $(echo 'const { S } = await import("/js/state.js"); const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "dots " + devicePixelRatio, "max " + await w.isMaximized(), "full " + await w.isFullscreen(), S.view + " " + S.reader?.idx, "calm " + !!S.calm, "keys " + document.hasFocus()].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2) : 'none'" | page; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
kept() { echo "kept: $(defaults read "$BOX/Library/Preferences/org.khizanalibrary.app" KhizanaWindow 2>&1)"; }
for i in $(seq 100); do [ -e "$DESK/app-30/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-30/Khizana.app"; ear; down; sleep 1; defaults delete "$BOX/Library/Preferences/org.khizanalibrary.app" KhizanaWindow 2>&1; up; sleep 1.5; front Khizana; now "nothing kept"; kept
place 1240 800; hand key cmd+q; sleep 3; kept; up; sleep 2; now "moved the moment before the end"
echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return S.view' | T=60 page; sleep 2
set -- $(at '[data-act="calm"]'); hand click $1 $(($2 + 31)); sleep 3; now "our button: whole"; hand key left; sleep 1.5; hand key esc; sleep 3; now "← then Esc"; hand key left; sleep 1.5; now "← pressed"; hand key cmd+f; sleep 1; echo "⌘F: on $(echo 'return document.activeElement?.className + " " + document.activeElement?.tagName' | page)"
down; kept; date -u +%T
