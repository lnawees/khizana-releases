. "$TOOLS/mac/mac.sh"
# a PDF led to its next page by ‹ › (WebKit's own smooth scrolling in build 15), then a double click in and one back: does it stay on its page, as on an iPad it did not?
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear
for i in $(seq 100); do [ -e "$DESK/app-16/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 5
WHERE='const b = document.querySelector(".pdfpane .pdfbody"), r = b.getBoundingClientRect(), y = r.top + r.height / 2, g = [...b.querySelectorAll(".pg")].find((e) => { const q = e.getBoundingClientRect(); return q.top <= y && q.bottom >= y; }); return (g ? g.querySelector(".pgn").textContent : "NONE") + "/" + Math.round(b.scrollTop)'
for B in ${BUILDS:-15 16}; do
  down; APP="$DESK/app-$B/Khizana.app"; [ -d "$APP" ] || { echo "no build $B"; continue; }; up; place > /dev/null; sleep 2
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page > /dev/null
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 3
  read PX PY < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return Math.round(r.x + r.width / 2) + " " + Math.round(r.y + r.height / 2)' | page); PY=$((PY + 31))
  for i in 1 2 3 4 5 6 7 8; do
    A=$(echo "document.querySelector('.pdfpane [data-p=\"next\"]').click(); await new Promise((r) => setTimeout(r, 1300)); $WHERE" | page)
    hand click $PX $PY 2; sleep 1; C=$(echo "$WHERE" | page); [ $i = 3 ] && shot "$B-in"
    hand click $PX $PY 2; sleep 1; D=$(echo "$WHERE" | page); [ $i = 3 ] && shot "$B-back"
    echo "build $B, $i: led to $A, in $C, back $D"
  done
done
down; date -u +%T
