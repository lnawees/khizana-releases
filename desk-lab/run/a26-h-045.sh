. "$TOOLS/mac/mac.sh"
# build 18: «الرافد» typed on the Mac's Arabic keys with the English keyboard on, by the real keyboard, then ⏎; then the same on Windows' keys
ear; for i in $(seq 100); do [ -e "$DESK/app-18/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 6; done; sleep 4
down; APP="$DESK/app-18/Khizana.app"; up; place > /dev/null; sleep 2; "$DESK/keys" now
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S } = await import("/js/state.js"); S.dialog = null; return document.hasFocus()' | page
hand key cmd+t; sleep 1.2
try_() { hand key cmd+f; sleep 0.6; hand key cmd+a; sleep 0.2; for c in "$@"; do hand key "$c"; sleep 0.08; done; sleep 0.8; shot "$N-typed"; hand key return; sleep 6
  echo "$*: $(echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ q: S.results?.q, typed: S.results?.typedAs, note: document.querySelector(".respanel .notice")?.innerText, tabs: [...document.querySelectorAll("[role=tab]")].map((x) => x.innerText.replace(/\s+/g, " ")).join(" | ") })' | page)"; shot "$N"; }
N=mac try_ h g n h t v; N=pc try_ h g v h t "]"
down; date -u +%T
