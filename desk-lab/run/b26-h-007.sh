. "$TOOLS/mac/mac.sh"
# the system's own keys (⌘H, ⌘M, ⌘, ⌘Q) while something of Khizana's lies over the page: the first question, the tips, «ما الجديد» (build ${N:-31})
N=${N:-31}; APP="$DESK/app-$N/Khizana.app"; ear
fresh() { down; sleep 0.5; mkdir -p "$DESK/aside3"; for d in "Library/Application Support/Khizana" "Library/Application Support/org.khizanalibrary.app" Library/WebKit Library/Preferences/org.khizanalibrary.app.plist; do [ -e "$BOX/$d" ] && mv "$BOX/$d" "$DESK/aside3/$(basename "$d")-$RANDOM"; done; killall cfprefsd 2>/dev/null; sleep 0.5; up; sleep 2; front; }
front() { osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; sleep 0.7; }
seen() { osascript -e 'tell application "System Events" to tell process "Khizana" to get visible' 2>&1; }
small() { osascript -e 'tell application "System Events" to tell process "Khizana" to get value of attribute "AXMinimized" of window 1' 2>&1; }
over() { echo 'const { S } = await import("/js/state.js"); return (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : S.dialog ? "window " + S.dialog.kind : "nothing") + " over " + S.view' | page; }
three() {
  echo "== $1: $(over)"
  hand key cmd+h; sleep 1.2; echo "⌘H: seen $(seen)"; front
  hand key cmd+m; sleep 1.5; echo "⌘M: put away $(small)"; osascript -e 'tell application "System Events" to tell process "Khizana" to set value of attribute "AXMinimized" of window 1 to false' > /dev/null 2>&1; sleep 1.2; front
  hand key cmd+,; sleep 1.2; echo "⌘,: $(over)"
}
ends() { hand key cmd+q; sleep 2.5; pgrep -x Khizana > /dev/null && echo "⌘Q: STILL RUNNING" || echo "⌘Q: ended"; }
fresh; three "the first start"; ends
fresh; hand text "Sam"; sleep 0.5; hand key return; sleep 3; three "the tips"; ends
up; sleep 2; front; echo "$(over)"; ends
up; sleep 2; front; hand key esc; sleep 1; echo 'const { actions } = await import("/js/actions.js"); actions.whatsnew(); return 1' | page; sleep 1.5; three "«ما الجديد»"; ends
date -u +%T
