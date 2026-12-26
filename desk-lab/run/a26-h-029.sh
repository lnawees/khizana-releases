. "$TOOLS/mac/mac.sh"
# «حجم خط البرنامج» on a Mac: how many of the screen's dots a pixel of the page is then, and is a print still sharp?
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear; down; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); APP="$DESK/app-13/Khizana.app"; up
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}' > /dev/null; sleep 1
for Z in 1 1.5; do
  echo "const { setUiScale } = await import('/js/api.js'); setUiScale($Z); await new Promise((r) => setTimeout(r, 700)); return ['scale $Z', 'dots ' + devicePixelRatio, 'inner ' + innerWidth, 'outer ' + outerWidth, 'zoom ' + (visualViewport?.scale ?? '')]" | page
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); await new Promise((r) => setTimeout(r, 600)); const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); return 1' | page > /dev/null
  until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 2.5
  echo 'return [...document.querySelectorAll(".pdfpane .pg img, .pdfpane .pg canvas")].map((x) => x.tagName + " " + (x.naturalWidth || x.width) + " in " + Math.round(x.getBoundingClientRect().width)).slice(0, 3)' | page
  screencapture -x -t jpg -R$((X + 80)),50,1440,900 "$OUT/zoom-$Z.jpg"
done
echo 'const { setUiScale } = await import("/js/api.js"); setUiScale(1); return 1' | page; date -u +%T
