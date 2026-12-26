. "$TOOLS/mac/mac.sh"
# build 14 again, from its home page: the covers' words and the Quran's page by the screen's own dots, carried from one screen to the other
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
ear; down; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); APP="$DESK/app-14/Khizana.app"; up; sleep 1
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 860}' > /dev/null; sleep 1.5; }
snap() { screencapture -x -t jpg -R$1,$2,1440,860 "$OUT/$3.jpg"; }
COV='const { dots } = await import("/js/api.js"); const c = [...document.querySelectorAll(".cvpic")].filter((i) => i.getBoundingClientRect().width > 0), b = c.filter((i) => i.src.startsWith("blob:")); return ["dots " + dots(), "told " + devicePixelRatio, "resizes " + (window.kzR || 0), "covers " + c.length, "as pictures " + b.length, [...new Set(b.map((i) => (i.naturalWidth / parseFloat(i.parentElement.style.width)).toFixed(2)))]]'
QUR='const { dots } = await import("/js/api.js"); return ["dots " + dots(), "told " + devicePixelRatio, "resizes " + (window.kzR || 0), [...document.querySelectorAll(".mushaf canvas")].map((c) => [c.width, c.getBoundingClientRect()]).filter(([w, r]) => r.bottom > 0 && r.top < innerHeight).map(([w, r]) => w + " for " + r.width.toFixed(1) + " = " + (w / r.width).toFixed(3))]'
SIZE() { echo "const { setUiScale } = await import('/js/api.js'); setUiScale($1); await new Promise((r) => setTimeout(r, 900)); return 'scale $1'" | page; }
OLD='window.kzD ||= Object.getOwnPropertyDescriptor(window, "devicePixelRatio"); Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => 2 }); dispatchEvent(new Event("resize")); return "older"'
NEW='Object.defineProperty(window, "devicePixelRatio", window.kzD); dispatchEvent(new Event("resize")); return "newer, " + devicePixelRatio'
echo 'window.kzR = 0; addEventListener("resize", () => { kzR++; }); const { S } = await import("/js/state.js"); S.dialog = null; const { actions } = await import("/js/actions.js"); localStorage.setItem("khizana.keepBack", JSON.stringify("close")); actions.drhome(document.createElement("button")); return S.view' | page
to 0 31; sleep 3; echo "ordinary: $(echo "$COV" | page)"; snap 0 31 1-home-ordinary
to $((X + 80)) 50; sleep 2; echo "carried to the sharp one: $(echo "$COV" | page)"; snap $((X + 80)) 50 2-home-sharp
SIZE 1.25; sleep 2; echo "sharp, 1.25: $(echo "$COV" | page)"; snap $((X + 80)) 50 3-home-sharp-125
echo "$OLD" | page; sleep 2; echo "as an older macOS counts: $(echo "$COV" | page)"; echo "$NEW" | page; SIZE 1
to 0 31; sleep 2; echo "carried back: $(echo "$COV" | page)"
to $((X + 80)) 50; sleep 1
echo 'const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); return at.id' | T=60 page
until_ 'return !!document.querySelector(".mushaf canvas")' 60; sleep 3
echo "Quran, sharp: $(echo "$QUR" | page)"; snap $((X + 80)) 50 4-quran-sharp
SIZE 1.25; sleep 2; echo "Quran, sharp, 1.25: $(echo "$QUR" | page)"; snap $((X + 80)) 50 5-quran-sharp-125
echo "$OLD" | page; sleep 2; echo "as an older macOS counts: $(echo "$QUR" | page)"; echo "$NEW" | page; SIZE 1; sleep 1
to 0 31; sleep 2; echo "Quran, carried to the ordinary one: $(echo "$QUR" | page)"; snap 0 31 7-quran-ordinary
to $((X + 80)) 50; sleep 2; echo "Quran, carried back to the sharp one: $(echo "$QUR" | page)"; snap $((X + 80)) 50 8-quran-back
echo "== how quickly"; T=100 page < "$DESK/rel/desk-lab/files/speed.js"
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
