. "$TOOLS/mac/mac.sh"
# macOS 27, build 42, an Arabic system: the three buttons at the right, the strip's room, before and after the whole screen; the menu
arabic() { defaults write -g AppleLanguages '("ar-IQ","en")'; defaults write -g AppleLocale ar_IQ; defaults write -g AppleTextDirection -bool YES; defaults write -g NSForceRightToLeftWritingDirection -bool YES; }
english() { defaults write -g AppleLanguages '("en-US")'; defaults write -g AppleLocale en_US; defaults write -g AppleTextDirection -bool NO; defaults delete -g NSForceRightToLeftWritingDirection; }
front() { osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null 2>&1; sleep 0.8; }
APP="$DESK/app-42/Khizana.app"; ear; down; arabic; up; place 1440 860 > /dev/null; front; echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page
btn() { echo "$1: $(osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size} of (every button of window 1 whose subrole is "AXCloseButton" or subrole is "AXFullScreenButton")' 2>&1) | window $(win) | $(echo 'return [document.body.className, innerWidth + "x" + innerHeight, "first tab ends at " + Math.round(document.querySelector(".wtab")?.getBoundingClientRect().right ?? 0)].join(" | ")' | page)"; }
btn "at first"; shot 1-first
hand key ctrl+cmd+f; sleep 3.5; btn "whole"; shot 2-whole; hand key ctrl+cmd+f; sleep 3.5; btn "after"; shot 3-after
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); S.dialog = null; const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books)[0]; await openBook(b.id, 0, 1); return b.title' | page; sleep 1.5; shot 4-book
osascript -e 'tell application "System Events" to tell process "Khizana" to click menu bar item 3 of menu bar 1' > /dev/null 2>&1; sleep 1.2; shot 5-menu; hand key esc; sleep 0.4
osascript -e 'tell application "System Events" to tell process "Khizana" to click menu bar item 6 of menu bar 1' > /dev/null 2>&1; sleep 1.2; shot 6-menu; hand key esc; sleep 0.4
osascript -e 'tell application "System Events" to tell process "Khizana" to get name of every menu bar item of menu bar 1' 2>&1
down; english; date -u +%T
