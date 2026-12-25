#!/bin/bash
# The steps walked on a simulator that boot.sh started.   go.sh phone -i first home reader      (-i: the app put in anew first)
k=$1; shift
curl -s -m 3 -o /dev/null http://127.0.0.1:9200/ || { nohup node "$TOOLS/serve.mjs" > /tmp/ear.log 2>&1 & sleep 1.5; }
if [ "$1" = -i ]; then shift; xcrun simctl install "$(cat /tmp/$k.udid)" "$(cat /tmp/app.path)" && echo "installed $(cat /tmp/app.path)"; fi
port=$([ "$k" = phone ] && echo 8100 || echo 8101)
curl -s -m 20 -o /dev/null http://127.0.0.1:$port/status || { echo "the finger is started again"; SIMCTL_CHILD_USE_PORT=$port xcrun simctl launch "$(cat /tmp/$k.udid)" com.facebook.WebDriverAgentRunner.xctrunner; for i in $(seq 60); do curl -s -m 3 -o /dev/null http://127.0.0.1:$port/status && break; sleep 2; done; }
mem() { P=$(pgrep -f "Khizana.app/Khizana" | head -1); [ -n "$P" ] && footprint "$P" 2>/dev/null | grep -E "phys_footprint|Footprint:" | head -3 | tr '\n' ' '; for w in $(pgrep -f "com.apple.WebKit.WebContent"); do footprint "$w" 2>/dev/null | grep -E "Footprint:" | head -1 | tr '\n' ' '; done; echo; }
for s in "$@"; do echo "== $s"; node "$TOOLS/go.mjs" "$k" "$STEPS/$s.mjs"; echo "memory: $(mem)"; done
tail -40 "/tmp/page-$k.log" 2>/dev/null | cut -c1-600
