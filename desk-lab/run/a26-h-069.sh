. "$TOOLS/mac/mac.sh"
# build 28: the window's place on two screens, after the whole screen, ended in it (⌘Q), closed in it (⌘W), as large as the desk; and the keys after it
now() { echo "$1: window $(win) | $(echo 'const { S } = await import("/js/state.js"); const w = window.__TAURI__.window.getCurrentWindow(); return [innerWidth + "x" + innerHeight, "dots " + devicePixelRatio, "max " + await w.isMaximized(), "full " + await w.isFullscreen(), "idx " + S.reader?.idx, "keys " + document.hasFocus()].join(" | ")' | page)"; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
to() { osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" -e "tell application \"System Events\" to tell process \"Khizana\" to set size of window 1 to {$3, $4}" -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$1, $2}" > /dev/null; sleep 1; }
kept() { echo "kept: $(defaults read "$BOX/Library/Preferences/org.khizanalibrary.app" KhizanaWindow 2>&1)"; }
for i in $(seq 100); do [ -e "$DESK/app-28/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-28/Khizana.app"; ear; down; up; sleep 1.5; now "never kept before"; front Khizana; to -1500 100 1200 700; now "left on the sharp screen"; down; kept; up; sleep 2; now "opened again"
to 300 120 1200 700; down; kept; up; sleep 2; now "opened again on the first"
hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "whole and back"; hand key left; sleep 1.5; now "← pressed"
hand key ctrl+cmd+f; sleep 3; hand key cmd+q; sleep 3; kept; up; sleep 2; now "opened after it was ended whole"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "as large as the desk"; kept
down; up; sleep 2; now "opened so"; hand key ctrl+cmd+f; sleep 3; hand key ctrl+cmd+f; sleep 3; now "whole and back"
echo 'const w = window.__TAURI__.window.getCurrentWindow(); await w.toggleMaximize(); return 1' | page; sleep 1.5; now "small again"; kept
hand key ctrl+cmd+f; sleep 3; hand key cmd+w; sleep 3; echo "closed while whole: windows $(win)"; open "$APP"; sleep 2; now "brought back"
date -u +%T
