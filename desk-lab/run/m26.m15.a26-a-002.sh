. "$TOOLS/mac/mac.sh"
ear; time up; sleep 3; shot 1-open; win
echo 'return [navigator.userAgent, window.KHIZANA_MAC, innerWidth+"x"+innerHeight, devicePixelRatio, document.body.className, getComputedStyle(document.body).getPropertyValue("--macroom"), location.href]' | page
osascript -e 'tell application "System Events" to tell process "Khizana" to get {name, title, role description} of windows' -e 'tell application "System Events" to tell process "Khizana" to get name of menu bar items of menu bar 1' 2>&1
osascript -e 'tell application "System Events" to tell process "Khizana" to get name of menu items of menus of menu bar items of menu bar 1' 2>&1
ls -la "$BOX" "$BOX/Library/Application Support" 2>&1 | head -40; find "$BOX" -name "*.sqlite*" 2>/dev/null
cat /tmp/page-mac.log; log show --last 3m --style compact --predicate '(process == "Khizana" OR sender == "Sandbox") AND (eventMessage CONTAINS[c] "khizana" OR messageType == error)' 2>/dev/null | grep -v "^Filtering\|^Timestamp" | cut -c1-220 | sort -u -k5 | head -60
