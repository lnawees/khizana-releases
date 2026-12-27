bash "$TOOLS/go.sh" pad keys3
screencapture -x "$OUT/mac.png" && sips -Z 1200 "$OUT/mac.png" --setProperty format jpeg --out "$OUT/mac.jpg" > /dev/null; rm -f "$OUT/mac.png"
