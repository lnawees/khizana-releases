. "$TOOLS/mac/mac.sh"
# a PDF's double click in and back, filmed on both screens: builds 15 (led step by step before the iPhone's cures? no: the first form of the animation), 16 and 17 (its last form)
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear; for i in $(seq 100); do [ -e "$DESK/app-17/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 4
books; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//')
for B in 16 17; do
  down; APP="$DESK/app-$B/Khizana.app"; [ -d "$APP" ] || { echo "no build $B"; continue; }; up; place > /dev/null; sleep 2
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page > /dev/null
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 3
  read L T W H < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(" ")' | page)
  PX=$((L + W / 2)); PY=$((T + H / 2 + 31))
  hand move $PX $PY; sleep 1
  screencapture -x -v -V 9 -R "$L,$((T + 31)),$W,$H" "$OUT/$B.mov" & sleep 2.2
  python3 -c 'import time; print("in at", time.time())'; hand click $PX $PY 2; sleep 1.6
  python3 -c 'import time; print("back at", time.time())'; hand click $PX $PY 2; sleep 1.6
  python3 -c 'import time; print("in at", time.time())'; hand click $PX $PY 2; wait %1 2>/dev/null; wait
  ls -l "$OUT/$B.mov"
done
which ffmpeg ffprobe; down; date -u +%T
