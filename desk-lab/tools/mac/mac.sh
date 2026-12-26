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
