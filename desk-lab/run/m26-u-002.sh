log show --last 16m --style compact --predicate 'process == "Khizana" AND (eventMessage CONTAINS "xception" OR eventMessage CONTAINS "Panel" OR eventMessage CONTAINS "hang")' 2>/dev/null | grep -v CoreDisplay | head -90 | cut -c1-230
echo ---; osascript -e 'tell application "System Events" to tell process "Khizana" to get {name, position, size} of windows' 2>&1 | head -3; screencapture -x -t jpg "$OUT/now.jpg"
sample Khizana 2 -mayDie 2>/dev/null | sed -n '/Call graph/,/Total number/p' | head -70 | cut -c1-170
codesign -d --entitlements - "$(cat "$DESK/app.path")" 2>/dev/null | grep -a "Key\|Bool" | head -40
