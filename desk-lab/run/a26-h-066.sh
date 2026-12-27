. "$TOOLS/mac/mac.sh"
# build 27: the window's place and size: after the whole screen, after a new start, ended while it fills the screen (⌘Q), closed so (⌘W), and as large as the desk
now() { echo "$1: window $(win) | $(echo 'const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "max " + await w.isMaximized(), "full " + await w.isFullscreen(), "focus " + document.hasFocus()].join(" | ")' | page) | in front: $(osascript -e 'tell application "System Events" to get name of first process whose frontmost is true')"; }
calm() { echo "const { setCalm } = await import('/js/reader.js'); setCalm($1); return 1" | page > /dev/null; sleep 3; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
kept() { echo "kept: $(tr -d ' \r\n' < "$BOX/Library/Application Support/org.khizanalibrary.app/.window-state.json" | cut -c1-200)"; }
for i in $(seq 100); do [ -e "$DESK/app-27/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-27/Khizana.app"; ear; down; up; sleep 1.5; now "as it opened"; front Khizana; place 1100 760; sleep 0.6; hand drag 1099 790 1500 890; sleep 0.8; now "by hand"
down; kept; up; sleep 2; now "started again"
calm true; calm false; now "after the whole screen"
hand key ctrl+cmd+f; sleep 3; now "whole"; hand key cmd+q; sleep 3; kept; up; sleep 2; now "opened after it was ended whole"
hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "whole and back"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "as large as the desk"
hand key ctrl+cmd+f; sleep 3; hand key cmd+q; sleep 3; kept; up; sleep 2; now "ended whole when it was so large"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "small again"
date -u +%T
