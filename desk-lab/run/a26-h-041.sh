. "$TOOLS/mac/mac.sh"
# a PDF's double click in and back, filmed: builds 16 (the animation in its first form) and 17 (its last form); the library that had the PDF is put back first
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear; down
L="$BOX/Library/Application Support/Khizana"; ls -l "$DESK/aside" | head; mkdir -p "$DESK/aside2"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside2/" \;; cp "$DESK/aside/library.sqlite" "$L/library.sqlite"
for B in 16 17; do
  down; APP="$DESK/app-$B/Khizana.app"; [ -d "$APP" ] || { echo "no build $B"; continue; }; up; place > /dev/null; sleep 2
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), a = Array.isArray(l) ? l : l.books, b = a.find((x) => /المهر/.test(x.title)); if (!b) return a.map((x) => x.title).join(" | "); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return "opened"' | page
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60 || { shot "$B-not"; continue; }; sleep 3
  read L_ T W H < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(" ")' | page)
  PX=$((L_ + W / 2)); PY=$((T + H / 2 + 31))
  hand move $PX $PY; sleep 1
  screencapture -x -v -V 9 -R "$L_,$((T + 31)),$W,$H" "$OUT/$B.mov" & sleep 2.2
  for WAY in in back in; do hand click $PX $PY 2; sleep 1.6; done; wait
  ls -l "$OUT/$B.mov"
done
down; date -u +%T
