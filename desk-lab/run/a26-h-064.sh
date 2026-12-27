. "$TOOLS/mac/mac.sh"
# build 25: the window as it was left yesterday, taken to the whole screen and back
now() { echo "$1: window $(win) | $(echo 'const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "max " + await w.isMaximized(), "full " + await w.isFullscreen()].join(" | ")' | page)"; }
calm() { echo "const { setCalm } = await import('/js/reader.js'); setCalm($1); return 1" | page > /dev/null; sleep 3; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
for i in $(seq 100); do [ -e "$DESK/app-25/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-25/Khizana.app"; ear; down; up; sleep 1.5; front Khizana; place 1100 760; sleep 0.6; hand drag 1099 790 1500 890; sleep 0.8; now "by hand"
down; up; sleep 2; front Khizana; now "started again"
calm true; calm false; now "after the whole screen"
hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "after the system's own keys"
down; up; sleep 2; now "started once more"; shot started; date -u +%T
