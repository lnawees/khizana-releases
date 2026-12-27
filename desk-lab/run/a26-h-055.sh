. "$TOOLS/mac/mac.sh"
# the letters' size of a printed page as the PDF beside it goes, the way of reading changes and the side folds: always the width's own?
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
ear; down; APP="$DESK/app-23/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
size() { echo "const { S } = await import('/js/state.js'); const m = document.querySelector('.main'), e = [...document.querySelectorAll('.main .paper')].find((x) => x.getBoundingClientRect().bottom > 120), r = e.getBoundingClientRect(), t = e.querySelector('p') || e, st = document.documentElement.style; return ['$1', 'scroll ' + S.scroll, 'side ' + !!document.querySelector('.reader .side'), 'pdf ' + !!document.querySelector('.pdfpane'), 'main ' + m.clientWidth, 'paper ' + Math.round(r.x) + '+' + Math.round(r.width), getComputedStyle(t).fontSize, 'pw ' + st.getPropertyValue('--pw'), 'ps ' + st.getPropertyValue('--ps'), e.className].join(' | ')" | page; }
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); S.scroll = false; await openBook(b.id, 0, 12); return 1' | page; sleep 6; size opened
for i in 1 2 3; do hand click $(at '[data-act="pdf"]'); sleep 5; size "pdf pressed"; done
for i in 1 2 3; do hand click $(at '.side-toggle'); sleep 1.5; size "side pressed"; done
for i in 1 2; do echo 'const { actions } = await import("/js/actions.js"); actions.scrollmode(); return 1' | page > /dev/null; sleep 1.5; size "way of reading"; done
hand click $(at '[data-act="pdf"]'); sleep 5; size "pdf pressed"; hand click $(at '.side-toggle'); sleep 1.5; size "side pressed"; hand click $(at '[data-act="pdf"]'); sleep 5; size "pdf pressed"
shot size; down; date -u +%T
