. "$TOOLS/mac/mac.sh"
# build 14: what is drawn by the screen's own dots (the covers' words, the Quran's page), on the ordinary screen, carried to the sharp one and
# back, at «حجم خط البرنامج» of 1.25, and as an older macOS counts them (its screen's own alone)
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
for i in $(seq 180); do [ -f "$DESK/app-14/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done
ear; down; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); APP="$DESK/app-14/Khizana.app"; up; place; sleep 1
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 860}' > /dev/null; sleep 1.5; }
snap() { screencapture -x -t jpg -R$1,$2,1440,860 "$OUT/$3.jpg"; }
COV='const { dots } = await import("/js/api.js"); const c = [...document.querySelectorAll(".cvpic")].filter((i) => i.getBoundingClientRect().width > 0); return ["dots " + dots(), "told " + devicePixelRatio, "resizes " + (window.kzR || 0), "covers " + c.length, "as pictures " + c.filter((i) => i.src.startsWith("blob:")).length, [...new Set(c.filter((i) => i.src.startsWith("blob:")).map((i) => (i.naturalWidth / parseFloat(i.parentElement.style.width)).toFixed(2)))]]'
QUR='const { dots } = await import("/js/api.js"); return ["dots " + dots(), "told " + devicePixelRatio, [...document.querySelectorAll(".mushaf canvas")].map((c) => c.width + " for " + c.getBoundingClientRect().width.toFixed(1) + " = " + (c.width / c.getBoundingClientRect().width).toFixed(3))]'
SIZE() { echo "const { setUiScale } = await import('/js/api.js'); setUiScale($1); await new Promise((r) => setTimeout(r, 900)); return 'scale $1'" | page; }
echo 'window.kzR = 0; addEventListener("resize", () => { kzR++; }); const { S } = await import("/js/state.js"); S.dialog = null; const { actions } = await import("/js/actions.js"); return [S.view, document.body.className]' | page
to 0 31; sleep 2; echo "ordinary: $(echo "$COV" | page)"; snap 0 31 1-home-ordinary
to $((X + 80)) 50; sleep 2; echo "carried to the sharp one: $(echo "$COV" | page)"; snap $((X + 80)) 50 2-home-sharp
SIZE 1.25; sleep 1.5; echo "sharp, 1.25: $(echo "$COV" | page)"; snap $((X + 80)) 50 3-home-sharp-125
echo 'Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => 2 }); dispatchEvent(new Event("resize")); return 1' | page; sleep 1.5; echo "as an older macOS counts: $(echo "$COV" | page)"
SIZE 1
echo 'delete window.devicePixelRatio; dispatchEvent(new Event("resize")); return devicePixelRatio' | page
echo 'const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return at.id' | T=60 page
until_ 'return !!document.querySelector(".mushaf canvas")' 60; sleep 3
echo "Quran, sharp: $(echo "$QUR" | page)"; snap $((X + 80)) 50 4-quran-sharp
SIZE 1.25; sleep 1.5; echo "Quran, sharp, 1.25: $(echo "$QUR" | page)"; snap $((X + 80)) 50 5-quran-sharp-125
echo 'Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => 2 }); dispatchEvent(new Event("resize")); return 1' | page; sleep 1.5; echo "as an older macOS counts: $(echo "$QUR" | page)"; snap $((X + 80)) 50 6-quran-older
echo 'delete window.devicePixelRatio; dispatchEvent(new Event("resize")); return devicePixelRatio' | page; SIZE 1; sleep 1
to 0 31; sleep 2; echo "Quran, carried back to the ordinary one: $(echo "$QUR" | page)"; snap 0 31 7-quran-ordinary
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
