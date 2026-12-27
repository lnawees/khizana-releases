. "$TOOLS/mac/mac.sh"
# the same words, with the box itself asking the Mac not to put right what is typed (h-046 set it too late: the box had the focus already)
ear; down; APP="$DESK/app-18/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
echo 'const { S } = await import("/js/state.js"); S.dialog = null; return document.hasFocus()' | page
hand key cmd+t; sleep 1.2
typed() { echo "$1: $(echo 'const a = document.activeElement; return JSON.stringify([a.value, a.getAttribute("autocorrect"), a.getAttribute("autocapitalize"), a.spellcheck])' | page)"; }
way() { echo "--- $1"; echo "$2; return 1" | page > /dev/null; }
try_() { hand key cmd+f; sleep 0.5; hand key cmd+a; sleep 0.2; hand key delete; sleep 0.2; for c in $2; do hand key "$c"; sleep 0.12; done; sleep 0.9; typed "$1"; shot "$3"; }
three() { try_ "hgvht]" "h g v h t ]" "$1-1"; try_ "hgh hgl " "h g h space h g l space" "$1-2"; try_ "ugl " "u g l space" "$1-3"; try_ "teh " "t e h space" "$1-4"; }
"$DESK/keys" on com.apple.keylayout.US; sleep 0.5
hand key cmd+f; sleep 0.5
way "as it is" ""; three asis
way "autocorrect off" 'document.activeElement.setAttribute("autocorrect", "off")'; three ac
way "autocorrect off, spellcheck false" 'const a = document.activeElement; a.setAttribute("autocorrect", "off"); a.spellcheck = false'; three both
way "spellcheck false alone" 'const a = document.activeElement; a.removeAttribute("autocorrect"); a.spellcheck = false'; three sp
"$DESK/keys" on com.apple.keylayout.US; down; date -u +%T
