. "$TOOLS/mac/mac.sh"
# two screens, one of them of two dots a point: where the window opens after it was left on each (build 24, as in main)
now() { echo "$1: window $(win) | $(echo 'return [innerWidth + "x" + innerHeight, "dots " + devicePixelRatio].join(" | ")' | page)"; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e "tell application \"System Events\" to tell process \"Khizana\" to set size of window 1 to {$3, $4}" -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" > /dev/null; sleep 1; }
kept() { echo "kept: $(tr -d ' \r\n' < "$BOX/Library/Application Support/org.khizanalibrary.app/.window-state.json" | cut -c1-200)"; }
osascript -l JavaScript -e 'ObjC.import("AppKit"); $.NSScreen.screens.js.map((s) => [s.frame.origin.x, s.frame.origin.y, s.frame.size.width, s.frame.size.height, "dots " + s.backingScaleFactor].join(" ")).join(" ; ")'
pgrep -fl sharp | head -3
APP="$DESK/app-24/Khizana.app"; ear; down; up; sleep 1.5; front Khizana; to -1500 100 1200 700; now "left on the sharp screen"; down; kept; up; sleep 2; now "opened again"
to 300 120 1200 700; now "left on the first screen"; down; kept; up; sleep 2; now "opened again"; down; date -u +%T
