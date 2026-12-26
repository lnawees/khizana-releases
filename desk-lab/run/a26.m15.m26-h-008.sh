. "$TOOLS/mac/mac.sh"
# a Mac whose language is Arabic: the side of the three buttons, the room left for them, the tabs, the full screen
ear; down
defaults write -g AppleLanguages '("ar-IQ","en")'; defaults write -g AppleLocale ar_IQ
up; place; sleep 1; shot 1-arabic
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, subrole} of every button of window 1' 2>&1
echo 'const r = (q) => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && [b.x, b.y, b.width, b.height].map(Math.round); }; return { mac: window.KHIZANA_MAC, cls: document.body.className, room: getComputedStyle(document.body).getPropertyValue("--macroom"), bar: r(".titlebar"), tab: r(".wtab"), plus: r("[data-act=winnew]"), lang: navigator.language }' | page
osascript -e 'tell application "System Events" to tell process "Khizana" to get name of every menu bar item of menu bar 1' 2>&1
hand key ctrl+cmd+f; sleep 3; shot 2-full; echo 'return document.body.className' | page; hand key ctrl+cmd+f; sleep 3; shot 3-back; win
osascript -e 'tell application "System Events" to tell process "Khizana" to click menu bar item 2 of menu bar 1' > /dev/null 2>&1; sleep 1; shot 4-menu; hand key esc; sleep 0.4
osascript -e 'tell application "System Events" to tell process "Khizana" to click menu bar item 6 of menu bar 1' > /dev/null 2>&1; sleep 1; shot 5-window-menu; hand key esc; sleep 0.4
osascript -e 'tell application "System Events" to tell process "Khizana" to click menu bar item 5 of menu bar 1' > /dev/null 2>&1; sleep 1; shot 6-view-menu; hand key esc
down; defaults write -g AppleLanguages '("en-US")'; defaults write -g AppleLocale en_US; up; place; shot 7-english
for i in 2 3 4 5 7; do osascript -e "tell application \"System Events\" to tell process \"Khizana\" to click menu bar item $i of menu bar 1" > /dev/null 2>&1; sleep 0.8; shot "8-menu-$i"; hand key esc; sleep 0.4; done
