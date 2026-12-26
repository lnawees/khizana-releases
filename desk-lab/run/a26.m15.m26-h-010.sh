. "$TOOLS/mac/mac.sh"
# a Mac whose language is Arabic, as System Settings leaves it: written from the right, its windows' buttons at the right
ear; cat "$DESK/app.path"; down; books
arabic() { defaults write -g AppleLanguages '("ar-IQ","en")'; defaults write -g AppleLocale ar_IQ; defaults write -g AppleTextDirection -bool YES; defaults write -g NSForceRightToLeftWritingDirection -bool YES; }
english() { defaults write -g AppleLanguages '("en-US")'; defaults write -g AppleLocale en_US; defaults write -g AppleTextDirection -bool NO; defaults delete -g NSForceRightToLeftWritingDirection; }
arabic; sleep 1; open -n -a TextEdit; sleep 3; hand key cmd+n; sleep 1.5; shot 1-textedit; osascript -e 'tell application "TextEdit" to quit'; sleep 1
up; place; sleep 1.5; shot 2-arabic
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, subrole} of every button of window 1' 2>&1
strip='const r = (q) => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && [b.x, b.y, b.width, b.height].map(Math.round); }; return { mac: window.KHIZANA_MAC, cls: document.body.className, room: getComputedStyle(document.body).getPropertyValue("--macroom"), bar: r(".titlebar"), tab: r(".wtab"), plus: r("[data-act=winnew]"), lang: navigator.language }'
echo "$strip" | page
P=$(echo 'const r = document.querySelector("[data-act=winnew]").getBoundingClientRect(); return Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31)' | page); hand click $P; sleep 1.2; echo "$strip" | page; shot 3-tabs
hand drag 200 50 320 130 900 400; sleep 0.8; echo "dragged: $(win)"; hand drag 320 130 200 50 900 400; sleep 0.8; echo "back: $(win)"
hand click 200 50; sleep 0.4; hand key cmd+t; sleep 1; state "a click on the strip, then cmd+t"
hand key ctrl+cmd+f; sleep 3; shot 4-full; echo "$strip" | page; hand key ctrl+cmd+f; sleep 3; shot 5-back; echo "$strip" | page
hand key cmd+,; sleep 1.2; shot 6-settings
for i in 2 5 6 7; do osascript -e "tell application \"System Events\" to tell process \"Khizana\" to click menu bar item $i of menu bar 1" > /dev/null 2>&1; sleep 0.9; shot "7-menu-$i"; hand key esc; sleep 0.4; done
# a dialog open: the strip still moves the window; closed and brought back
echo 'const { actions } = await import("/js/actions.js"); actions.about?.(); return "about"' | page; sleep 1; shot 8-about; hand drag 200 50 300 120 900 400; sleep 0.8; echo "dragged under a dialog: $(win)"; echo 'const { S } = await import("/js/state.js"); return S.dialog?.kind' | page
down; english; sleep 1; up; place; echo "$strip" | page
