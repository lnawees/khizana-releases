P="$(cat /tmp/pad.udid)"
xcrun simctl terminate "$P" org.khizanalibrary.app; xcrun simctl terminate "$P" com.facebook.WebDriverAgentRunner.xctrunner; sleep 2
SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch "$P" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 30); do curl -s -m 3 http://127.0.0.1:8101/status | head -c 200 && break; sleep 2; done
echo; uptime
xcrun simctl spawn "$P" log show --last 1m --predicate 'process CONTAINS "WebDriverAgent" AND (messageType == error OR eventMessage CONTAINS "ServerURL")' --style compact 2>&1 | cut -c1-300 | tail -8
xcrun simctl io "$P" screenshot --type=jpeg "$OUT/after.jpg" && sips -Z 1000 "$OUT/after.jpg" >/dev/null
