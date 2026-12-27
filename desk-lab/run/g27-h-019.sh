. "$TOOLS/mac/mac.sh"
# macOS 27, build 42: the three buttons before, in and after the whole screen, by our own button, by the green one and by ⌃⌘F; filmed
for i in $(seq 400); do [ -e "$DESK/built-42" ] && break; sleep 2; done; sleep 1
APP="$DESK/app-42/Khizana.app"; ear; down; up; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 1; named | cut -c1-20
btn() { echo "$1: $(osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size} of (every button of window 1 whose subrole is "AXCloseButton" or subrole is "AXFullScreenButton")' 2>&1) | window $(win) | $(echo 'return [document.body.className, innerWidth + "x" + innerHeight, "room " + document.body.style.getPropertyValue("--macroom")].join(" | ")' | page)"; }
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); S.dialog = null; const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books)[0]; await openBook(b.id, 0, 1); return b.title' | page; sleep 1.5
btn "at first"; screencapture -x -t png -R 0,28,240,80 "$OUT/1-first.png"
echo 'const { actions } = await import("/js/actions.js"); actions.calm(document.createElement("b")); return "calm"' | page; sleep 3.5; btn "in the whole screen, by our button"; shot 2-whole
hand key esc; sleep 3.5; btn "after it"; screencapture -x -t png -R 0,28,240,80 "$OUT/3-after.png"
osascript -e 'tell application "System Events" to tell process "Khizana" to click (first button of window 1 whose subrole is "AXFullScreenButton")' > /dev/null 2>&1; sleep 3.5; btn "in the whole screen, by the green one"; shot 4-green
osascript -e 'tell application "System Events" to tell process "Khizana" to set value of attribute "AXFullScreen" of window 1 to false' 2>&1; sleep 3.5; btn "after the green one"; screencapture -x -t png -R 0,28,240,80 "$OUT/5-after-green.png"
hand key ctrl+cmd+f; sleep 3.5; btn "⌃⌘F"; hand key ctrl+cmd+f; sleep 3.5; btn "⌃⌘F again"; screencapture -x -t png -R 0,28,240,80 "$OUT/6-after-keys.png"; shot 7-end
down; date -u +%T
