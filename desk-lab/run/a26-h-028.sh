. "$TOOLS/mac/mac.sh"
# a print read on the Mac's sharp screen with build 12 (pull request 407), then 13 (its cures on a Mac too): thrown, enlarged by two fingers, sharp again?
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
for i in $(seq 100); do [ -f "$DESK/app-13/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done
ear; down; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//')
FRAMES='const T0 = performance.now(); window.kzF = { late: 0, n: 0, worst: 0, on: true }; let last = T0; const f = () => { const now = performance.now(), d = now - last; last = now; kzF.n++; if (d > 25) kzF.late++; kzF.worst = Math.max(kzF.worst, Math.round(d)); if (kzF.on) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1'
DONE='kzF.on = false; return [kzF.late + " late of " + kzF.n + ", worst " + kzF.worst, [...document.querySelectorAll(".pdfpane .pg img, .pdfpane .pg canvas")].map((x) => x.tagName + " " + (x.naturalWidth || x.width) + " in " + Math.round(x.getBoundingClientRect().width)).slice(0, 5)]'
for B in 12 13; do
  APP="$DESK/app-$B/Khizana.app"; up; echo "== build $B"
  osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}' > /dev/null; sleep 1
  echo 'const { api } = await import("/js/api.js"); const b = await api("books", {}); return (Array.isArray(b) ? b : b.books).some((x) => /المهر/.test(x.title))' | page | grep -q true || {
    echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { openCard } = await import("/js/online.js"); openCard("1146", "khizana"); return "asked"' | page
    until_ 'return !!document.querySelector(".bookcard [data-act=netaddall]")' 40; echo 'document.querySelector(".bookcard [data-act=netaddall]").click(); return "pressed"' | page
    until_ 'const { api } = await import("/js/api.js"); const b = await api("books", {}); return (Array.isArray(b) ? b : b.books).some((x) => /المهر/.test(x.title))' 60; }
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); if (!b) return "no book"; await openBook(b.id, 0, 8); return [b.id, b.title]' | page; sleep 1
  echo 'const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); await new Promise((r) => setTimeout(r, 1200)); const b = [...document.querySelectorAll(".pdfpane button")].find((x) => x.textContent.trim() === "نزّل"); if (b) b.click(); return [!!b, devicePixelRatio]' | page
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 90; sleep 3
  W=$(osascript -e 'tell application "System Events" to tell process "Khizana" to get id of window 1' 2>/dev/null); P=$(echo 'const r = document.querySelector(".pdfpane .pdfbody").getBoundingClientRect(); return Math.round(r.x + r.width / 2) + " " + Math.round(r.y + r.height / 2)' | page); set -- $P; PX=$((X + 80 + $1)); PY=$((50 + $2)); echo "at $PX,$PY"
  snap() { screencapture -x -t jpg -R$((X + 80)),50,1440,900 "$OUT/$B-$1.jpg"; }
  snap 1-open
  echo "$FRAMES" | page > /dev/null; for i in 1 2 3; do hand swipe $PX $PY 0 -900 14 1; sleep 0.5; done; sleep 0.5; echo "thrown: $(echo "$DONE" | page)"; snap 2-thrown; sleep 1.5; snap 3-rested
  echo "$FRAMES" | page > /dev/null; hand pinch $PX $PY 2 24; sleep 0.25; echo "spread: $(echo "$DONE" | page)"; snap 4-spread; sleep 2; echo "after: $(echo "$DONE" | page)"; snap 5-sharp
  hand swipe $PX $PY 0 -500 14 1; sleep 1.5; snap 6-larger-down; hand pinch $PX $PY 0.4 24; sleep 1.5; snap 7-closed
  down; sleep 2
done
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
