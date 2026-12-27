. "$TOOLS/mac/mac.sh"
# the whole screen on this Intel Mac: Khizana stood still on its way there (h-001). Of every program, or of Khizana alone?
fs() { osascript -e "tell application \"System Events\" to tell process \"$1\" to get value of attribute \"AXFullScreen\" of window 1" 2>&1; }
press() { local p y; p=$(echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => { const r = x.getBoundingClientRect(); return r.width && r.top > 0 && r.top + r.height / 2 < innerHeight - 6 }), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + window.screenY + window.outerHeight - window.innerHeight) : 'none'" | page); [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; hand click $p; }
sw_vers; sysctl -n hw.model machdep.cpu.brand_string hw.ncpu; system_profiler SPDisplaysDataType 2>/dev/null | head -24
pgrep -x Khizana > /dev/null && { echo "Khizana, left as it was: in the whole screen $(fs Khizana)"; shot 0-left; }
pkill -9 -x Khizana; sleep 3
open -a TextEdit; sleep 4; osascript -e 'tell application "System Events" to tell process "TextEdit" to set frontmost to true' -e 'tell application "System Events" to keystroke "n" using command down'; sleep 2; echo "TextEdit: $(fs TextEdit)"
osascript -e 'tell application "System Events" to tell process "TextEdit" to set value of attribute "AXFullScreen" of window 1 to true'
for i in 1 2 4 8; do sleep $i; echo "TextEdit after $i s more: $(fs TextEdit)"; done; shot 1-textedit; osascript -e 'tell application "System Events" to keystroke "abc"'; sleep 1; shot 2-textedit-typed
osascript -e 'tell application "System Events" to tell process "TextEdit" to set value of attribute "AXFullScreen" of window 1 to false'; sleep 6; echo "TextEdit back: $(fs TextEdit)"; pkill -9 -x TextEdit; sleep 2; shot 3-desk
ear; up; sleep 3; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null
echo 'const { S } = await import("/js/state.js"); const { render } = await import("/js/app.js"); S.dialog = null; render(); const { openBook } = await import("/js/reader.js"); await openBook(1); return "a book"' | page; sleep 3; hand click 700 500; sleep 0.5
look() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const t = performance.now(); const f = await Promise.race([new Promise((r) => requestAnimationFrame(() => r("drawn after " + Math.round(performance.now() - t) + " ms"))), new Promise((r) => setTimeout(() => r("NOTHING DRAWN"), 1500))]); return [S.calm ? "calm" : "not calm", f, document.visibilityState, "keys " + document.hasFocus(), innerWidth + "x" + innerHeight, "page " + S.reader?.idx].join(" | ")' | page) | AX $(fs Khizana) | $(win)"; }
look before; press '.rfull'; for i in 1 2 3 4 5 6 7 8 9 10 11 12; do sleep 1; look "$i"; done; shot 4-khizana
hand key left; sleep 1; look "←"; hand key esc; sleep 4; look "Esc"; shot 5-khizana-esc
