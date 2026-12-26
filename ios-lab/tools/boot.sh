#!/bin/bash
# One simulator, and a finger for it (WebDriverAgent).   boot.sh phone "iPhone 17" [26.5]   boot.sh pad "iPad (A16)" [18.6]
k=$1; name=$2; ver=$3
port=$([ "$k" = phone ] && echo 8100 || echo 8101)
id=$(xcrun simctl list devices available -j | python3 -c '
import json,re,sys
want,ver=sys.argv[1],sys.argv[2]; best=None; names=[]
for rt,ds in json.load(sys.stdin)["devices"].items():
    m=re.search(r"iOS-(\d+)-(\d+)$",rt)
    if not m: continue
    v=(int(m[1]),int(m[2])); names.append((v,[d["name"] for d in ds]))
    if ver and ".".join(map(str,v))!=ver: continue
    for d in ds:
        if d["name"]==want and (best is None or v>best[0]): best=(v,d["udid"])
print(best[1] if best else "")
if not best: print(names,file=sys.stderr)' "$name" "$ver")
[ -n "$id" ] || { echo "no $name $ver"; exit 1; }
echo "$k: $name $ver $id"
echo "$id" > /tmp/$k.udid
xcrun simctl boot "$id" || true
time xcrun simctl bootstatus "$id" -b | tail -2
# (iPadOS 26 opens every app in a window of its own, and the finger's app then never leaves the front: full screen first)
if [ "$k" = pad ] && [ "$(xcrun simctl spawn "$id" defaults read com.apple.springboard SBChamoisWindowingEnabled 2>/dev/null)" != 0 ]; then
  for w in SBChamoisWindowingEnabled SBMedusaMultitaskingEnabled; do xcrun simctl spawn "$id" defaults write com.apple.springboard $w -bool false; done
  sleep 3; xcrun simctl shutdown "$id"; xcrun simctl boot "$id"; time xcrun simctl bootstatus "$id" -b | tail -2
  xcrun simctl spawn "$id" defaults read com.apple.springboard SBChamoisWindowingEnabled
fi
# (a first start goes on working for minutes after it says it is done, and nothing else gets a turn meanwhile)
for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
R=$(ls -d /tmp/wda/Build/Products/*simulator/WebDriverAgentRunner-Runner.app)
[ -n "$R" ] || { echo "no WebDriverAgent: wda.sh first"; exit 1; }
xcrun simctl install "$id" "$R"
SIMCTL_CHILD_USE_PORT=$port xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 40); do curl -s -m 3 http://127.0.0.1:$port/status > /tmp/wda-$k.json && break; sleep 1.5; done
head -c 600 /tmp/wda-$k.json; echo
