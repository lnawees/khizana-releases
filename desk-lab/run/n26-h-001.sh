# does this Mac show a window to save in at all (TextEdit's own), before Khizana is asked
date; open -a TextEdit; sleep 6; osascript -e 'tell application "TextEdit" to activate' -e 'tell application "TextEdit" to make new document with properties {text:"تجربة"}'; sleep 2
[ -x "$DESK/hand" ] || swiftc -O -o "$DESK/hand" "$TOOLS/mac/hand.swift" 2>&1 | grep error; "$DESK/hand" key cmd+s
for i in $(seq 40); do n=$(osascript -e 'tell application "System Events" to tell process "TextEdit" to get (count of windows) + (count of sheets of window 1)' 2>&1); [ "$n" -gt 1 ] 2>/dev/null && break; sleep 0.5; done; echo "after $i halves of a second: $n"; sleep 1; screencapture -x -t jpg "$OUT/textedit.jpg"
"$DESK/hand" key esc; sleep 1; osascript -e 'tell application "TextEdit" to quit saving no'; ps aux | grep -E "iconservices|quicklook" | grep -v grep | head -5
