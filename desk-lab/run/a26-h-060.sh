. "$TOOLS/mac/mac.sh"
# with a Mac's usual motion (build 24): the Quran turned by two fingers, the whole screen taken and left, a cover shown whole, the book's window, a notice at the foot
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
film() { screencapture -x -v -V "$2" -R "0,31,1440,860" "$OUT/$1.mov" & sleep 2.2; }
now() { echo 'const { S } = await import("/js/state.js"); return [S.view, "idx " + S.reader?.idx, "calm " + !!S.calm, "full " + document.body.classList.contains("macfull"), innerWidth + "x" + innerHeight, "pages seen " + [...document.querySelectorAll(".mushaf")].filter((x) => { const r = x.getBoundingClientRect(); return r.width && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; }).length, "turning " + document.querySelectorAll(".turning").length, "dialog " + (S.dialog?.kind ?? "-")].join(" | ")' | page; }
ear; down; defaults write com.apple.universalaccess reduceMotion -bool false; APP="$DESK/app-24/Khizana.app"; up; sleep 1
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' -e 'tell application "System Events" to tell process "Khizana" to set position of window 1 to {0, 31}' -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 860}' > /dev/null; sleep 1.5
for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); store.set("scrollMode", false); S.scroll = false; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return at.id' | T=60 page
until_ 'return !!document.querySelector(".mushaf canvas")' 60; sleep 3; echo "the Quran: $(now)"
film quran 7; hand swipe 500 460 300 0 12 1; sleep 1.6; echo "next: $(now)"; hand swipe 500 460 -300 0 12 1; wait; echo "last: $(now)"
for k in 1 2 3; do hand swipe 500 460 300 0 12 1; sleep 1.6; echo "next: $(now)"; done
film whole 8; hand click $(at '[data-act="calm"]'); sleep 3.5; echo "whole screen: $(now)"; wait
screencapture -x -t jpg "$OUT/whole.jpg"
for k in 1 2; do hand swipe 500 460 300 0 12 1; sleep 1.8; echo "next: $(now)"; done; hand swipe 500 460 -300 0 12 1; sleep 1.8; echo "last: $(now)"
hand key esc; sleep 3; echo "left: $(now)"
echo 'const { goHome } = await import("/js/library.js").catch(() => ({})); const { S } = await import("/js/state.js"); S.view = "library"; const { render } = await import("/js/app.js"); render(); return 1' | page; sleep 2
c=$(at '.main [data-act] .cvb, .main .cover, .main .cv'); echo "a cover at $c"; film cover 8; hand click $c; sleep 2.2; echo "pressed: $(now)"; wait; screencapture -x -t jpg "$OUT/cover.jpg"
down; date -u +%T
