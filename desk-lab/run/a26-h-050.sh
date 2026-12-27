. "$TOOLS/mac/mac.sh"
# Khizana's own movements on a Mac with its usual motion (the lab's Macs were set to less of it till now): each done by hand, the frames counted, some filmed
for i in $(seq 100); do [ -e "$DESK/app-20/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 5
ear; swift "$DESK/motion.swift"; down; APP="$DESK/app-20/Khizana.app"; up; place > /dev/null; sleep 2
echo 'return "less motion asked of the page: " + matchMedia("(prefers-reduced-motion: reduce)").matches' | page
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S } = await import("/js/state.js"); S.dialog = null; window.kzErr = []; addEventListener("error", (e) => kzErr.push(e.message)); addEventListener("unhandledrejection", (e) => kzErr.push("promise: " + (e.reason?.message || e.reason))); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); return document.hasFocus()' | page; sleep 2
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
# mv NAME MS command…: the frames from just before the command on
mv_() { local n="$1" ms="$2"; shift 2
  echo "window.kzF = []; let l = performance.now(); const t0 = l, f = (n) => { kzF.push([Math.round(n - t0), Math.round((n - l) * 10) / 10]); l = n; if (n - t0 < $ms) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1" | page > /dev/null
  "$@"; sleep "$(python3 -c "print($ms/1000 + .3)")"
  echo "$n: $(echo 'const F = kzF.slice(1), late = F.filter((x) => x[1] > 25); return F.length + " frames, late " + late.length + ", longest " + Math.max(...F.map((x) => x[1])) + " ms" + (late.length ? " (at " + late.slice(0, 8).map((x) => x[0] + ": " + x[1]).join(", ") + ")" : "")' | page)"; }
click_() { local p; p=$(at "$1"); [ "$p" = none ] && { echo "no $1"; return; }; hand click $p; }
mv_ "nothing at all" 900 true
mv_ "new tab" 1100 hand key cmd+t; shot newtab
mv_ "tab 1" 1100 hand key cmd+1; mv_ "tab 2" 1100 hand key cmd+2; mv_ "tab closed" 1100 hand key cmd+w
mv_ "فهرس folded" 1100 click_ ".side-toggle"; mv_ "فهرس opened" 1100 click_ ".side-toggle"; mv_ "فهرس folded again" 1100 click_ ".side-toggle"; mv_ "فهرس opened again" 1100 click_ ".side-toggle"
mv_ "a page on, by the key" 1100 hand key left; mv_ "a page back" 1100 hand key right
mv_ "two fingers turn a page" 1400 hand swipe 420 380 260 0 14 1; state "after it"; mv_ "and back" 1400 hand swipe 420 380 -260 0 14 1; state "after that"
mv_ "menu «المزيد»" 900 click_ '[data-menu="more"]'; shot menu; mv_ "menu closed" 900 hand key esc
mv_ "settings" 1200 hand key cmd+,; mv_ "back" 1200 hand key cmd+"["
mv_ "bigger" 900 hand key cmd+=; mv_ "as it was" 900 hand key cmd+0
mv_ "the PDF opened" 2600 click_ '[data-act="pdf"]'; mv_ "‹" 1100 click_ '.pdfpane [data-p="next"]'; mv_ "›" 1100 click_ '.pdfpane [data-p="prev"]'; mv_ "the PDF closed" 1200 click_ '.pdfpane [data-p="close"]'
hand key cmd+t; sleep 1
mv_ "«كتبي»" 1200 click_ '[data-act="mybooks"]'; mv_ "«الرئيسية»" 1200 click_ '[data-act="home"]'
read X Y W H <<< "0 31 1024 674"
screencapture -x -v -V 9 -R "$X,$Y,$W,$H" "$OUT/tabs.mov" & sleep 2.2; hand key cmd+t; sleep 1.2; hand key cmd+t; sleep 1.2; hand key cmd+w; sleep 1.2; hand key cmd+w; wait
hand key cmd+1; sleep 1.5; T1=$(at ".side-toggle")
screencapture -x -v -V 8 -R "$X,$Y,$W,$H" "$OUT/fold.mov" & sleep 2.2; hand click $T1; sleep 1.4; hand click $(at ".side-toggle"); wait
screencapture -x -v -V 8 -R "$X,$Y,$W,$H" "$OUT/turn.mov" & sleep 2.2; hand swipe 420 380 260 0 14 1; sleep 1.6; hand swipe 420 380 -260 0 14 1; wait
echo "errors: $(echo 'return JSON.stringify(kzErr)' | page)"; ls -l "$OUT" | awk '{print $5, $9}'
down; date -u +%T
