# What the lab's scripts for a Mac do one after the other:   . "$TOOLS/mac/mac.sh"
APP=$(cat "$DESK/app.path" 2>/dev/null)
BOX=~/Library/Containers/org.khizanalibrary.app/Data
HAND="$DESK/hand"
[ "$HAND" -nt "$TOOLS/mac/hand.swift" ] || swiftc -O -o "$HAND" "$TOOLS/mac/hand.swift" 2>&1 | grep error
hand() { "$HAND" "$@"; }
# ear: the server the page under test speaks with (serve.mjs)
ear() { curl -s -m 2 -o /dev/null http://127.0.0.1:9200/ || { (nohup node "$TOOLS/mac/serve.mjs" > "$DESK/ear.log" 2>&1 &); sleep 1; }; }
# page: the text on its input runs in Khizana's page (an async function's body); what it returns is printed. T: seconds to wait
page() {
  local code; code=$(cat)
  curl -s -m "${T:-40}" --data-binary "$code" "http://127.0.0.1:9200/eval?d=mac&t=$(( ${T:-40} * 1000 - 500 ))" | python3 -c '
import json, sys
try: j = json.load(sys.stdin)
except Exception as e: print("no answer", e); sys.exit(1)
v = j.get("v") if j.get("ok") else "FAILED " + str(j.get("e"))
print(v if isinstance(v, str) else json.dumps(v, ensure_ascii=False))
sys.exit(0 if j.get("ok") else 1)'
}
# shot NAME: the whole screen
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
# win: the windows as the system sees them
win() { osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size} of windows' 2>&1; }
# up: Khizana opened, and its page there
up() {
  open -n "$APP" "$@" 2>&1
  for i in $(seq 60); do echo 'return document.readyState + " " + document.body.className' | T=3 page 2>/dev/null | grep -q complete && break; sleep 0.5; done
}
down() {
  osascript -e 'tell application id "org.khizanalibrary.app" to quit' 2>&1
  for i in $(seq 20); do pgrep -x Khizana > /dev/null || return 0; sleep 0.3; done
  pkill -9 -x Khizana
}
# place: the window at the screen's corner, of one size on every Mac: a page's place x, y is x, y + 31 on the screen
place() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {0, 31}" -e "tell application \"System Events\" to tell process \"Khizana\" to set size of window 1 to {${1:-1024}, ${2:-674}}" > /dev/null 2>&1; sleep 0.5; win; }
# state: where the reader is: the page shown, the book's place, what is scrolled, the letters' size, the words chosen
state() { echo "${1:-}: $(echo 'const { S } = await import("/js/state.js"); const r = S.reader; return JSON.stringify({ view: S.view, dlg: S.dialog?.kind, menu: !!S.menu, ctx: !!S.ctx, tabs: document.querySelectorAll(".wtab").length, part: r?.part, idx: r?.idx, font: S.font ?? S.size, letters: getComputedStyle(document.querySelector("article.paper p, article p, .paper") || document.body).fontSize, scrolled: [...document.querySelectorAll("*")].filter((x) => x.scrollTop > 0).map((x) => (x.id || x.className || x.tagName).toString().slice(0, 30) + " " + Math.round(x.scrollTop)), chosen: String(getSelection()).slice(0, 80), full: document.body.classList.contains("macfull"), calm: !!S.calm })' | page)"; }
# books: the library of three books put in Khizana's place (Khizana closed first); named: no first question, no tips
books() {
  local L="$BOX/Library/Application Support/Khizana"; mkdir -p "$L" "$DESK/aside"
  find "$L" -maxdepth 1 -name "library.sqlite-*" -exec mv -f {} "$DESK/aside/" \;
  cp "$DESK/rel/desk-lab/files/library.sqlite" "$L/library.sqlite"
}
named() { echo 'const { S, store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); store.set("firsts", Object.fromEntries([...Array(60)].map((_, i) => [i, 1]))); const U = await import("/js/usage.js"); return Object.keys(U).join(" ") + " | " + Object.keys(localStorage).join(" ") + " | " + localStorage["khizana.usage"] + " | " + localStorage["khizana.firsts"]' | page; }
