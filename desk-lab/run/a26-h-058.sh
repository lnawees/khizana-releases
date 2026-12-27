. "$TOOLS/mac/mac.sh"
# «ما الجديد» by two fingers: one page a swipe, and none past its end (build 23)
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
ear; down; APP="$DESK/app-23/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); const { actions } = await import("/js/actions.js"); actions.whatsnew(); return 1' | page > /dev/null; sleep 1.5
n() { echo 'return document.querySelector(".gd-n")?.textContent ?? "closed"' | page; }
g=$(at '.gd-text'); echo "at $g: $(n)"; for k in 1 2 3; do hand swipe $g 200 0 12 1; sleep 1.6; echo "next: $(n)"; done; for k in 1 2 3; do hand swipe $g -200 0 12 1; sleep 1.6; echo "back: $(n)"; done
down; date -u +%T
