# a second screen, twice as sharp, for the pictures
clang -fobjc-arc -framework AppKit -framework CoreGraphics -framework Foundation -o "$DESK/sharp" "$TOOLS/mac/sharp.m" 2>&1 | grep -v warning | head
(nohup "$DESK/sharp" 1440 900 "$DESK/sharp.txt" > "$OUT/sharp.log" 2>&1 &); sleep 7; cat "$DESK/sharp.txt" "$OUT/sharp.log"
system_profiler SPDisplaysDataType 2>/dev/null | tail -30
screencapture -x -D 2 -t png "$OUT/second.png"; sips -g pixelWidth -g pixelHeight "$OUT/second.png"; pgrep -x sharp
