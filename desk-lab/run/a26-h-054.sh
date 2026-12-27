. "$TOOLS/mac/mac.sh"
# one swipe of two fingers, one page? (h-052: one swipe turned two on this Mac, now that it has its usual motion); every step written down with the time it came at
for i in $(seq 100); do [ -e "$DESK/app-23/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 5
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
ear; defaults write com.apple.universalaccess reduceMotion -bool false; down; APP="$DESK/app-23/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); S.scroll = false; await openBook(b.id, 0, 12); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import("/js/actions.js"); if (document.querySelector(".pdfpane")) await actions.pdf(); const { render } = await import("/js/app.js"); render(); window.kzW = []; addEventListener("wheel", (e) => kzW.push([Math.round(e.timeStamp), Math.round(performance.now()), Math.round(e.deltaX * 10) / 10, e.isTrusted ? "" : "lift"].join("/")), { capture: true, passive: true }); return S.reader.idx' | page; sleep 8
idx() { echo 'const { S } = await import("/js/state.js"); return S.reader.idx' | page; }
go() { echo 'kzW.length = 0; return 1' | page > /dev/null; local a; a=$(idx); hand swipe 420 380 "$@"; sleep 2.2; echo "swipe $*: $a to $(idx)"; }
go 260 0 14 1; echo "  $(echo 'return kzW.join(" ")' | page | cut -c1-700)"
for k in 1 2 3; do go -260 0 14 1; go 260 0 14 1; done
go 160 0 12 1; go -160 0 12 1; go 400 0 16 1; go -400 0 16 1; go 260 0 14 0; go -260 0 14 0; go 90 0 10 1; go -90 0 10 1; go 500 0 8 1; go -500 0 8 1
# three in a row, each begun in the glide of the one before
a=$(idx); hand swipe 420 380 260 0 14 0; hand swipe 420 380 260 0 14 0; hand swipe 420 380 260 0 14 1; sleep 2.2; echo "three in a row: $a to $(idx)"
a=$(idx); (hand swipe 420 380 -300 0 8 1 & sleep 0.75; kill $! 2>/dev/null; hand swipe 420 380 -300 0 8 1); sleep 2.2; echo "one begun in the other's glide: $a to $(idx)"
# down the page, and across in its glide
a=$(idx); hand swipe 420 380 0 -200 10 1; hand swipe 420 380 260 0 14 1; sleep 2.2; echo "down, then across: $a to $(idx)"
a=$(idx); hand swipe 420 380 -260 0 14 1; sleep 2.2; echo "back: $a to $(idx)"
film() { screencapture -x -v -V "$2" -R "0,31,1024,674" "$OUT/$1.mov" & sleep 2.2; }
echo 'const { S } = await import("/js/state.js"); S.scroll = true; const { render } = await import("/js/app.js"); render(); return 1' | page; sleep 1.5
hand move 500 500; sleep 0.5; film fold-23 8; hand click $(at ".side-toggle"); sleep 1.6; hand click $(at ".side-toggle"); wait
down; date -u +%T
