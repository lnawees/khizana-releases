#!/bin/bash
# The steps walked on a simulator that boot.sh started.   go.sh phone -i first home reader      (-i: the app put in anew first)
k=$1; shift
curl -s -m 3 -o /dev/null http://127.0.0.1:9200/ || { nohup node "$TOOLS/serve.mjs" > /tmp/ear.log 2>&1 & sleep 1.5; }
if [ "$1" = -i ]; then shift; xcrun simctl install "$(cat /tmp/$k.udid)" "$(cat /tmp/app.path)" && echo "installed $(cat /tmp/app.path)"; fi
for s in "$@"; do echo "== $s"; node "$TOOLS/go.mjs" "$k" "$STEPS/$s.mjs"; done
tail -40 "/tmp/page-$k.log" 2>/dev/null | cut -c1-600
