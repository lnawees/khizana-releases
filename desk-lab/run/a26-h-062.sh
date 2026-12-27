. "$TOOLS/mac/mac.sh"
# the window as it was left yesterday, taken to the whole screen and back (build 24); and what a program of the Mac's own does when sized from outside
now() { echo "$1: window $(win) | $(echo 'const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "max " + await w.isMaximized(), "full " + await w.isFullscreen()].join(" | ")' | page)"; }
calm() { echo "const { setCalm } = await import('/js/reader.js'); setCalm($1); return 1" | page > /dev/null; sleep 3; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
APP="$DESK/app-24/Khizana.app"; front Khizana; place 1100 760; sleep 0.6; hand drag 1099 790 1500 890; sleep 0.8; now "by hand"
down; up; sleep 2; front Khizana; now "started again"
echo 'const { S } = await import("/js/state.js"); return S.view + " " + S.reader?.idx' | page
calm true; calm false; now "after the whole screen"
down; up; sleep 2; front Khizana; now "started once more"; hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "after the system's own keys"
echo "TextEdit, sized from outside:"; echo hello > /tmp/a.txt; open -a TextEdit /tmp/a.txt; sleep 3; front TextEdit
te() { osascript -e 'tell application "System Events" to tell process "TextEdit" to get {position, size} of window 1' 2>&1; }
te; osascript -e 'tell application "System Events" to tell process "TextEdit" to set position of window 1 to {40, 60}' -e 'tell application "System Events" to tell process "TextEdit" to set size of window 1 to {1000, 640}' > /dev/null; sleep 1; echo "sized: $(te)"
hand key ctrl+cmd+f; sleep 3; echo "whole: $(te)"; hand key ctrl+cmd+f; sleep 3; echo "left: $(te)"
osascript -e 'tell application "TextEdit" to quit saving no' 2>&1; date -u +%T
