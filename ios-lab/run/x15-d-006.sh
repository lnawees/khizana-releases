P="$(cat /tmp/pad.udid)"
xcrun simctl spawn "$P" defaults read com.apple.springboard | grep -E "Chamois|Medusa|Flexible|MultitaskingMode"
xcrun simctl spawn "$P" defaults write com.apple.springboard SBChamoisWindowingEnabled -bool false
xcrun simctl spawn "$P" defaults write com.apple.springboard SBMedusaMultitaskingEnabled -bool false
xcrun simctl spawn "$P" launchctl kickstart -k system/com.apple.SpringBoard || xcrun simctl spawn "$P" launchctl stop com.apple.SpringBoard
sleep 12
xcrun simctl spawn "$P" defaults read com.apple.springboard | grep -E "Chamois|Medusa|Flexible|MultitaskingMode"
SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch "$P" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 30); do curl -s -m 3 http://127.0.0.1:8101/status > /tmp/st.json && break; sleep 1.5; done; head -c 300 /tmp/st.json; echo
xcrun simctl io "$P" screenshot --type=jpeg "$OUT/after.jpg" && sips -Z 1000 "$OUT/after.jpg" >/dev/null
xcrun simctl launch --terminate-running-process "$P" org.khizanalibrary.app; sleep 5
xcrun simctl io "$P" screenshot --type=jpeg "$OUT/app.jpg" && sips -Z 1000 "$OUT/app.jpg" >/dev/null
