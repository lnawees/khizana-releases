. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# the last calls of the system's side of the window that saves, whole
pkill -x Khizana; sleep 1.5; ear; up; place > /dev/null; front; sleep 1.5
echo 'const { saveFile } = await import("/js/api.js"); window.said = null; saveFile("x.pdf", [{ name: "PDF", extensions: ["pdf"] }]).then((p) => { window.said = [p]; }, (e) => { window.said = [String(e)]; }); return "asked"' | page; sleep 6
for P in $(pgrep -f openAndSavePanelService); do echo "-- $P"; sample "$P" 1 -mayDie > "$DESK/s.txt" 2>/dev/null; sed -n '/Call graph/,/Total number/p' "$DESK/s.txt" | sed -E 's/^[ +!:|]*[0-9]+ //; s/ \+ [0-9,]+ +\[0x.*//' | sed -n '/block_invoke_2  (in ViewBridge)/,$p' | head -110 | cut -c1-190; done
