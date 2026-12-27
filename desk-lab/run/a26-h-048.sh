. "$TOOLS/mac/mac.sh"
# a PDF led to its next page by ‹ › as WebKit itself scrolls (h-037 did not try that: this Mac asks for less motion, and the pages went there at once), then a double click in and one back
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear
for i in $(seq 100); do [ -e "$DESK/app-19/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 5
WHERE='const b = document.querySelector(".pdfpane .pdfbody"), r = b.getBoundingClientRect(), y = r.top + r.height / 2, g = [...b.querySelectorAll(".pg")].find((e) => { const q = e.getBoundingClientRect(); return q.top <= y && q.bottom >= y; }); return (g ? g.querySelector(".pgn").textContent : "NONE") + "/" + Math.round(b.scrollTop)'
down; APP="$DESK/app-19/Khizana.app"; up; place > /dev/null; sleep 2
echo 'const m = matchMedia("(prefers-reduced-motion: reduce)").matches; const real = window.matchMedia.bind(window); window.matchMedia = (q) => (/prefers-reduced-motion/.test(q) ? { matches: false, addEventListener() {}, removeEventListener() {}, media: q } : real(q)); window.kzErr = []; addEventListener("error", (e) => kzErr.push(e.message)); return "this Mac asks for less motion: " + m' | page
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page > /dev/null
until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 3
read PX PY < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return Math.round(r.x + r.width / 2) + " " + Math.round(r.y + r.height / 2)' | page); PY=$((PY + 31))
STEP='const bb = document.querySelector(".pdfpane .pdfbody"), way = []; document.querySelector(".pdfpane [data-p=\"TO\"]").click(); const t0 = performance.now(); while (performance.now() - t0 < 1300) { const y = Math.round(bb.scrollTop); if (way.at(-1) !== y) way.push(y); await new Promise((r) => requestAnimationFrame(r)); }'
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
  TO=next; [ $((i % 4)) = 0 ] && TO=prev
  A=$(echo "${STEP/TO/$TO}; $WHERE + ' in ' + way.length + ' steps'" | page)
  hand click $PX $PY 2; sleep 1; C=$(echo "$WHERE" | page); [ $i = 3 ] && shot "in"
  hand click $PX $PY 2; sleep 1; D=$(echo "$WHERE" | page); [ $i = 3 ] && shot "back"
  echo "$i: $TO led to $A, in $C, back $D"
done
# and made bigger first, then led on by the arrows (the pages stand to their side then), and back by a double click
hand click $PX $PY 2; sleep 1; echo "bigger: $(echo "$WHERE" | page)"
for i in 1 2 3; do A=$(echo "${STEP/TO/next}; $WHERE + ' in ' + way.length + ' steps'" | page); echo "bigger, $i: next led to $A"; done
hand click $PX $PY 2; sleep 1; echo "back: $(echo "$WHERE" | page)"; shot back-from-bigger
for i in 1 2 3; do A=$(echo "${STEP/TO/next}; $WHERE + ' in ' + way.length + ' steps'" | page); hand click $PX $PY 2; sleep 1; C=$(echo "$WHERE" | page); A2=$(echo "${STEP/TO/next}; $WHERE" | page); hand click $PX $PY 2; sleep 1; echo "again $i: next led to $A, in $C, next there $A2, back $(echo "$WHERE" | page)"; done
echo "errors: $(echo 'return JSON.stringify(kzErr)' | page)"
down; date -u +%T
