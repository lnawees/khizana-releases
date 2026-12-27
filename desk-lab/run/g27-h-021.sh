. "$TOOLS/mac/mac.sh"
# macOS 27, build 42, the tips off: the three buttons after the whole screen entered and left by our own button and by Esc, twice, and from a tab of several
APP="$DESK/app-42/Khizana.app"; ear; down; up; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 1; named | cut -c1-20
echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page
btn() { echo "$1: $(osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size} of (every button of window 1 whose subrole is "AXCloseButton" or subrole is "AXFullScreenButton")' 2>&1) | window $(win) | $(echo 'return [document.body.className, innerWidth + "x" + innerHeight, document.activeElement?.tagName].join(" | ")' | page)"; }
echo 'const { S, render } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); S.dialog = null; const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books)[0]; await openBook(b.id, 0, 1); return b.title' | page; sleep 1.5
btn "at first"
for n in 1 2; do
  echo 'const { actions } = await import("/js/actions.js"); actions.calm(document.createElement("b")); return "calm"' | page; sleep 3.5; btn "$n whole, by our button"
  hand key esc; sleep 3.5; btn "$n after Esc"; screencapture -x -t png -R 0,28,240,80 "$OUT/$n-after.png"
done
hand key left; sleep 1.2; echo "← turns: $(echo 'const { S } = await import("/js/state.js"); return S.reader?.pos ?? S.reader?.i ?? document.querySelector("[data-in=jump]")?.value' | page)"
down; date -u +%T
