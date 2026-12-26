. "$TOOLS/mac/mac.sh"
# nothing else at work on this Mac: builds 12 (without WebKit's cures) and 15 (with them) in turns: «الكتب» rolled (late frames / longest wait / the whole, ms), and a print thrown and pinched
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//')
FRAMES='const T0 = performance.now(); window.kzF = { late: 0, n: 0, worst: 0, on: true }; let last = T0; const f = () => { const now = performance.now(), d = now - last; last = now; kzF.n++; if (d > 25) kzF.late++; kzF.worst = Math.max(kzF.worst, Math.round(d)); if (kzF.on) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1'
DONE='kzF.on = false; return kzF.late + " late of " + kzF.n + ", worst " + kzF.worst'
uptime
for ROUND in 1 2 3; do for B in 12 15; do
  down; APP="$DESK/app-$B/Khizana.app"; up; place > /dev/null; sleep 2
  echo "$ROUND, build $B, ordinary screen, rolled: $(T=60 page < "$DESK/rel/desk-lab/files/roll.js")"
  osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}' > /dev/null; sleep 1.5
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page > /dev/null
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 3
  read PX PY < <(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return Math.round(r.x + r.width / 2) + " " + Math.round(r.y + r.height / 2)' | page); PX=$((PX + X + 80)); PY=$((PY + 50))
  echo "$FRAMES" | page > /dev/null; for i in 1 2 3; do hand swipe $PX $PY 0 -900 14 1; sleep 0.5; done; sleep 0.5; echo "$ROUND, build $B, sharp screen, print thrown: $(echo "$DONE" | page)"; sleep 2
  for k in 2 0.5 2; do echo "$FRAMES" | page > /dev/null; hand pinch $PX $PY $k 24; sleep 0.25; echo "$ROUND, build $B, pinched $k: $(echo "$DONE" | page)"; sleep 1.5; done
done; done
uptime; date -u +%T
