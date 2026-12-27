# the system's question («Would Like to Send You Notifications») answered while the walk goes on: it stood over the program just put in
for i in 1 2 3; do
  S=$(curl -s -m 10 http://127.0.0.1:8101/status | python3 -c 'import json,sys; print(json.load(sys.stdin).get("sessionId") or "")'); echo "session $S"
  curl -s -m 20 "http://127.0.0.1:8101/session/$S/alert/text" | head -c 300; echo
  curl -s -m 20 -X POST -H 'Content-Type: application/json' -d '{}' "http://127.0.0.1:8101/session/$S/alert/accept" | head -c 300; echo; sleep 2
done
xcrun simctl io "$(cat /tmp/pad.udid)" screenshot --type=jpeg "$OUT/after.jpg" 2>/dev/null; sips -Z 900 "$OUT/after.jpg" > /dev/null; tail -4 /tmp/page-pad.log | cut -c1-300
