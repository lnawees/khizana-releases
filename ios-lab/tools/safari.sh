#!/bin/bash
# Safari's own bars on a device, upright and on its side, to measure its icons by: pictures and the frames of its buttons.
#   safari.sh 8210 "iPhone 17" "iPhone 17 Pro Max"      (the ports from the first on)
port=$1; shift
R=$(ls -d /tmp/wda/Build/Products/*simulator/WebDriverAgentRunner-Runner.app)
for name in "$@"; do
  n=$(echo "$name" | tr -cd 'A-Za-z0-9')
  u=$(xcrun simctl create "saf-$n" "$name") || { echo "no $name"; continue; }
  echo "$name $u"
  xcrun simctl boot "$u"; xcrun simctl bootstatus "$u" -b | tail -1
  if [ "${name#iPad}" != "$name" ]; then
    for w in SBChamoisWindowingEnabled SBMedusaMultitaskingEnabled; do xcrun simctl spawn "$u" defaults write com.apple.springboard $w -bool false; done
    sleep 2; xcrun simctl shutdown "$u"; xcrun simctl boot "$u"; xcrun simctl bootstatus "$u" -b | tail -1
  fi
  xcrun simctl install "$u" "$R"; SIMCTL_CHILD_USE_PORT=$port xcrun simctl launch "$u" com.facebook.WebDriverAgentRunner.xctrunner > /dev/null
  W=http://127.0.0.1:$port
  for i in $(seq 60); do curl -s -m 3 $W/status > /tmp/w.$port && break; sleep 1.5; done
  xcrun simctl openurl "$u" https://example.com; sleep 14; xcrun simctl openurl "$u" https://example.com; sleep 6
  S=$(curl -s -m 60 -X POST -H 'content-type: application/json' -d '{"capabilities":{"alwaysMatch":{"bundleId":"com.apple.mobilesafari","forceAppLaunch":false,"shouldTerminateApp":false}}}' $W/session | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("sessionId") or d["value"]["sessionId"])')
  for way in PORTRAIT LANDSCAPE; do
    curl -s -m 30 -X POST -H 'content-type: application/json' -d "{\"orientation\":\"$way\"}" $W/session/$S/orientation > /dev/null; sleep 4
    xcrun simctl io "$u" screenshot --type=png "$OUT/$n-$way.png" > /dev/null 2>&1
    curl -s -m 60 "$W/session/$S/source?format=json" | python3 -c '
import json,sys
def walk(n):
    t=n.get("type","") or ""; r=n.get("rect") or n.get("frame") or {}
    if t in ("Button","TextField","Toolbar","NavigationBar","StatusBar","Application","XCUIElementTypeButton") or "Bar" in t:
        print("  ",t,n.get("name") or n.get("label") or "",r)
    for c in n.get("children") or []: walk(c)
v=json.load(sys.stdin)["value"]; walk(v if isinstance(v,dict) else json.loads(v))' > "$OUT/$n-$way.txt" 2>&1
    echo "$way: $(wc -l < "$OUT/$n-$way.txt") lines"; head -40 "$OUT/$n-$way.txt"
  done
  xcrun simctl shutdown "$u"; xcrun simctl delete "$u"
  port=$((port + 1))
done
