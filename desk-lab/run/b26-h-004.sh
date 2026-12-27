. "$TOOLS/mac/mac.sh"
# build 31: a cover of «الكتب» shown whole: turned by two fingers, by the arrows, put away by Esc
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return [S.view, "cover " + (document.querySelector(".bigcov .bc-t")?.textContent ?? "-"), "keys " + document.hasFocus(), "y " + scrollY].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width && x.getBoundingClientRect().top > 60), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2) : 'none'" | page; }
press() { local p; p=$(at "$1"); [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; set -- $p; hand click $1 $(($2 + 31)); }
A='const act = async (n, d = {}) => { const { actions } = await import("/js/actions.js"); const el = document.createElement("button"); Object.assign(el.dataset, d); await actions[n](el); };'
defaults write com.apple.universalaccess reduceMotion -bool false; defaults write com.apple.Accessibility ReduceMotionEnabled -int 0
for i in $(seq 400); do [ -e "$DESK/app-31/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-31/Khizana.app"; ear; down; up; sleep 1.5; named; sleep 1.5; down; up; sleep 1.5; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 1
echo "$A await act('klib'); return 1" | page; until_ 'return document.querySelectorAll(".kcv img, .kcv .cvb").length > 5' 60; sleep 2.5; now "«الكتب»"
echo 'return [...document.querySelectorAll(".kcv")].slice(0, 6).map((e) => e.getAttribute("aria-label") || e.title || e.dataset.id).join(" ؛ ")' | page
echo 'document.querySelector(".kcv").scrollIntoView({ block: "center" }); return 1' | page; sleep 0.8; press .kcv; sleep 1.2; now "pressed"; shot cover
screencapture -x -v -V 5 -R "0,31,1440,860" "$OUT/turn.mov" & sleep 1.8; hand swipe 700 450 300 0 12 1; wait; now "next by two fingers"
for k in 1 2; do hand swipe 700 450 300 0 12 1; sleep 1.4; now "next"; done; hand swipe 700 450 -300 0 12 1; sleep 1.4; now "back"; hand key left; sleep 0.8; now "←"; hand key right; sleep 0.8; now "→"
hand key esc; sleep 0.8; now "Esc"
date -u +%T
