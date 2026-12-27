. "$TOOLS/mac/mac.sh"
# macOS 27: the toolbar put back as the whole screen ends is there but not shown («seen false»), so the title bar is lower and the three buttons higher. Told to be shown: when?
down
python3 - "$DESK/bar.swift" "$DESK/bar2.swift" <<'P'
import sys
t = open(sys.argv[1], encoding='utf-8').read()
# F: shown as it is put back; G: shown once the whole screen is over; H: its own name each time; I: F, and hidden instead of taken away as the whole screen begins
t = t.replace('w.toolbar = b; w.toolbarStyle', 'if way == "F" { b.isVisible = true }; w.toolbar = b; if way == "F" { w.toolbar?.isVisible = true }; w.toolbarStyle')
t = t.replace('NSToolbar(identifier: "khizana")', 'NSToolbar(identifier: way == "H" ? "khizana\\(Date().timeIntervalSince1970)" : "khizana")')
t = t.replace('self.say("left it")', 'self.say("left it"); if way == "G" { self.w.toolbar?.isVisible = true; self.say("shown") }')
open(sys.argv[2], 'w', encoding='utf-8').write(t)
P
swiftc -O -o "$DESK/bar2" "$DESK/bar2.swift" 2>&1 | grep error
for x in F G H; do "$DESK/bar2" $x & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 0.5; done; kill -9 $p 2>/dev/null; sleep 0.5; done
date -u +%T
