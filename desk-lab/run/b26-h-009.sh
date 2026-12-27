. "$TOOLS/mac/mac.sh"
# the system's own keys (⌘H, ⌘M, ⌘, ⌘Q) while something of Khizana's lies over the page: the first question, the tips, «ما الجديد» (build ${N:-31})
N=32; for i in $(seq 400); do [ -e "$DESK/app-32/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; sleep 2; APP="$DESK/app-$N/Khizana.app"; ear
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
press() { local p; p=$(echo "const e = document.querySelector(\`$1\`), r = e?.getBoundingClientRect(); return r?.width ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page); [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; hand click $p; }
fresh; place 1440 860; sleep 0.8; hand text "Sam"; sleep 0.6; hand key return; sleep 0.8; [ "$(echo 'return !!document.querySelector(".welcome-ov")' | page)" = true ] && press '[data-act="welgo"]'; sleep 3
three "the tips"; ends; up; sleep 3; front; echo "opened again: $(over)"
echo 'const { S, store } = await import("/js/state.js"); const { firstClose } = await import("/js/firsts.js"); store.set("firsts", { off: 1 }); firstClose(); S.dialog = null; const { openBigCover } = await import("/js/bigcover.js"); openBigCover([{ id: "n1", title: "كتاب" }, { id: "n2", title: "كتاب آخر" }], 0); return !!document.querySelector(".bigcov")' | page
hand key cmd+h; sleep 1.2; echo "a cover, ⌘H: seen $(seen)"; front; hand key cmd+,; sleep 1.2; echo "⌘,: $(echo 'const { S } = await import("/js/state.js"); return S.view + ", cover " + !!document.querySelector(".bigcov")' | page)"; ends
date -u +%T
