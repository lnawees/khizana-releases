. "$TOOLS/mac/mac.sh"
# ended while it fills the whole screen (build 24): how it opens the next time; and a window made as large as the desk (a double press on the strip) taken to the whole screen and back
now() { echo "$1: window $(win) | $(echo 'const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "max " + await w.isMaximized(), "full " + await w.isFullscreen()].join(" | ")' | page)"; }
calm() { echo "const { setCalm } = await import('/js/reader.js'); setCalm($1); return 1" | page > /dev/null; sleep 3; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
kept() { python3 -c "import json,glob,os; print('kept:', [json.load(open(f)).get('main') for f in glob.glob(os.path.expanduser('$BOX/Library/Application Support/*/.window-state.json'))])"; }
APP="$DESK/app-24/Khizana.app"; front Khizana; place 1100 760; sleep 0.6; hand drag 1099 790 1400 850; sleep 0.8; now "by hand"
hand key ctrl+cmd+f; sleep 3; now "whole"; hand key cmd+q; sleep 3; pgrep -x Khizana > /dev/null && echo "still there"; kept
up; sleep 2; front Khizana; now "opened after it was ended whole"; shot opened
place 1100 760; sleep 0.6; hand drag 1099 790 1400 850; sleep 0.8; now "by hand again"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "as large as the desk"
hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "after the whole screen"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "small again"
down; kept; date -u +%T
