. "$TOOLS/mac/mac.sh"
# build 15: a print and the covers carried from the ordinary screen to the sharp one and back, and at «حجم خط البرنامج» of 1.25
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
for i in $(seq 200); do [ -f "$DESK/app-15/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done
ear; down; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); APP="$DESK/app-15/Khizana.app"; up; sleep 1
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 860}' > /dev/null; sleep 1.5; }
snap() { screencapture -x -t jpg -R$1,$2,1440,860 "$OUT/$3.jpg"; }
COV='const { dots } = await import("/js/api.js"); const c = [...document.querySelectorAll(".cvpic")].filter((i) => i.getBoundingClientRect().width > 0), b = c.filter((i) => i.src.startsWith("blob:")); return ["dots " + dots(), "told " + devicePixelRatio, "covers " + c.length, "as pictures " + b.length, [...new Set(b.map((i) => (i.naturalWidth / parseFloat(i.parentElement.style.width)).toFixed(2)))]]'
PDF='const { dots } = await import("/js/api.js"); return ["dots " + dots(), "told " + devicePixelRatio, [...document.querySelectorAll(".pdfpane .pg img, .pdfpane .pg canvas")].map((x) => [x.tagName, x.naturalWidth || x.width, x.getBoundingClientRect()]).filter(([, , r]) => r.bottom > 0 && r.top < innerHeight).map(([t, w, r]) => t + " " + w + " for " + Math.round(r.width) + " = " + (w / r.width).toFixed(2))]'
SIZE() { echo "const { setUiScale } = await import('/js/api.js'); setUiScale($1); await new Promise((r) => setTimeout(r, 900)); return 'scale $1'" | page; }
OLD='window.kzD ||= Object.getOwnPropertyDescriptor(window, "devicePixelRatio"); Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => 2 }); dispatchEvent(new Event("resize")); return "older"'
NEW='Object.defineProperty(window, "devicePixelRatio", window.kzD); dispatchEvent(new Event("resize")); return "newer, " + devicePixelRatio'
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { actions } = await import("/js/actions.js"); localStorage.setItem("khizana.keepBack", JSON.stringify("close")); actions.drhome(document.createElement("button")); return S.view' | page
to 0 31; sleep 1.5; echo 'const { actions } = await import("/js/actions.js"); actions.klib(document.createElement("button")); return 1' | page; sleep 5; echo "ordinary: $(echo "$COV" | page)"
to $((X + 80)) 50; sleep 2; echo "carried to the sharp one: $(echo "$COV" | page)"; snap $((X + 80)) 50 1-books-sharp
SIZE 1.25; sleep 2; echo "sharp, 1.25: $(echo "$COV" | page)"; SIZE 1; to 0 31; sleep 2; echo "carried back: $(echo "$COV" | page)"
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); const { actions } = await import("/js/actions.js"); await new Promise((r) => setTimeout(r, 1200)); if (!document.querySelector(".pdfpane")) await actions.pdf(); return b.id' | page
until_ 'return !!document.querySelector(".pdfpane .pg img, .pdfpane .pg canvas")' 60; sleep 2.5
echo "print, ordinary: $(echo "$PDF" | page)"; snap 0 31 2-print-ordinary
to $((X + 80)) 50; sleep 2; echo "print, carried to the sharp one: $(echo "$PDF" | page)"; snap $((X + 80)) 50 3-print-sharp
SIZE 1.25; sleep 2; echo "print, sharp, 1.25: $(echo "$PDF" | page)"; echo "$OLD" | page; sleep 2; echo "print, as an older macOS counts: $(echo "$PDF" | page)"; snap $((X + 80)) 50 4-print-older; echo "$NEW" | page; SIZE 1
to 0 31; sleep 2; echo "print, carried back: $(echo "$PDF" | page)"
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
