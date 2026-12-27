. "$TOOLS/mac/mac.sh"
# the side's folding, filmed: build 20 (over before it was seen) and 21 (it waits until the page is painted); then, in 21, a page turned by two fingers in the paged reader, a big cover, the first-time guide, and a PDF's arrows
for i in $(seq 100); do [ -e "$DESK/app-21/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 5
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
film() { screencapture -x -v -V "$2" -R "0,31,1024,674" "$OUT/$1.mov" & sleep 2.2; }
ear; defaults write com.apple.universalaccess reduceMotion -bool false
for B in 20 21; do
  down; APP="$DESK/app-$B/Khizana.app"; up; place > /dev/null; sleep 2
  echo "=== $B, $(echo 'return "less motion: " + matchMedia("(prefers-reduced-motion: reduce)").matches' | page)"
  osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
  echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; window.kzErr = []; addEventListener("error", (e) => kzErr.push(e.message)); addEventListener("unhandledrejection", (e) => kzErr.push("promise: " + (e.reason?.message || e.reason))); return 1' | page > /dev/null
  for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
  echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import("/js/actions.js"); if (document.querySelector(".pdfpane")) await actions.pdf(); return "the pdf beside it: " + !!document.querySelector(".pdfpane")' | page; sleep 8
  hand move 500 500; sleep 0.5; film "fold-$B" 8; hand click $(at ".side-toggle"); sleep 1.6; hand click $(at ".side-toggle"); wait
done
# the paged reader
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); const { render } = await import("/js/app.js"); S.scroll = false; render(); return 1' | page; sleep 1.5; state "paged"
film turn 9; hand swipe 420 380 260 0 14 1; sleep 1.8; hand swipe 420 380 -260 0 14 1; sleep 1.8; hand swipe 420 380 60 0 14 0; wait; state "after three swipes"
# a PDF's arrows
echo 'const { S } = await import("/js/state.js"); const { render } = await import("/js/app.js"); S.scroll = true; render(); const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page; sleep 5
WHERE='const b = document.querySelector(".pdfpane .pdfbody"), r = b.getBoundingClientRect(), y = r.top + r.height / 2, g = [...b.querySelectorAll(".pg")].find((e) => { const q = e.getBoundingClientRect(); return q.top <= y && q.bottom >= y; }); return (g ? g.querySelector(".pgn").textContent : "NONE") + "/" + Math.round(b.scrollTop)'
STEP='const bb = document.querySelector(".pdfpane .pdfbody"), way = []; document.querySelector(".pdfpane [data-p=\"TO\"]").click(); const t0 = performance.now(); while (performance.now() - t0 < 1300) { const y = Math.round(bb.scrollTop); if (way.at(-1) !== y) way.push(y); await new Promise((r) => requestAnimationFrame(r)); }'
read PX PY < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return Math.round(r.x + r.width / 2) + " " + Math.round(r.y + r.height / 2 + 31)' | page)
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
  TO=next; [ $((i % 4)) = 0 ] && TO=prev
  A=$(echo "${STEP/TO/$TO}; $WHERE + ' in ' + way.length + ' steps'" | page); hand click $PX $PY 2; sleep 1; C=$(echo "$WHERE" | page); hand click $PX $PY 2; sleep 1; echo "$i: $TO led to $A, in $C, back $(echo "$WHERE" | page)"
done
hand click $PX $PY 2; sleep 1; echo "bigger: $(echo "$WHERE" | page)"
for i in 1 2 3; do echo "bigger, $i: next led to $(echo "${STEP/TO/next}; $WHERE + ' in ' + way.length + ' steps'" | page)"; done
hand click $PX $PY 2; sleep 1; echo "back: $(echo "$WHERE" | page)"
film arrows 6; hand click $(at '.pdfpane [data-p="next"]'); sleep 1.2; hand click $(at '.pdfpane [data-p="next"]'); wait
echo "errors: $(echo 'return JSON.stringify(kzErr)' | page)"; down; ls -l "$OUT" | awk '{print $5, $9}'; date -u +%T
