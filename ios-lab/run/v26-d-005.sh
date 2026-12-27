bash "$TOOLS/go.sh" pad keys3
screencapture -x "$OUT/mac.png" && sips -Z 1200 "$OUT/mac.png" --setProperty format jpeg --out "$OUT/mac.jpg" > /dev/null; rm -f "$OUT/mac.png"
bash "$TOOLS/pointer.sh" build > "$OUT/build.txt" 2>&1; tail -n 2 "$OUT/build.txt"
bash "$TOOLS/pointer.sh" put
bash "$TOOLS/go.sh" pad rclick
bash "$TOOLS/go.sh" pad pdfwrite
