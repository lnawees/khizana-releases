. "$TOOLS/mac/mac.sh"
ear; pgrep -x Khizana > /dev/null || up; place
echo 'const { S } = await import("/js/state.js"); S.welcome = null; const { actions } = await import("/js/actions.js"); const { render } = await import("/js/app.js").catch(() => ({})); return Object.keys(actions).filter((k) => /home|library/i.test(k)).join(" ")' | page
strip='const t = [...document.querySelectorAll(".wtabs > *, .wtab, [data-act=winnew], .wplus")].map((x) => { const r = x.getBoundingClientRect(); return (x.className || x.tagName).toString().slice(0, 24) + " «" + x.textContent.trim().slice(0, 24) + "» " + [r.left, r.top, r.width, r.height].map(Math.round).join(","); }); return t'
echo "$strip" | page; state start
plus() { echo 'const b = [...document.querySelectorAll(".titlebar button")].find((x) => /newwin|winnew|wnew/.test(x.dataset.act || "")) || document.querySelector(".titlebar .wplus, .titlebar .wnew"); const r = b?.getBoundingClientRect(); return r ? Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31) : "none " + [...document.querySelectorAll(".titlebar button")].map((x) => x.dataset.act + ":" + x.className).join(" ")' | page; }
P=$(plus); echo "plus at $P"
hand click $P; sleep 1.2; state "after +"; echo "$strip" | page; shot 1-plus
hand drag 200 50 260 120; sleep 0.8; echo "dragged: $(win)"
hand drag 260 120 200 50; sleep 0.8; echo "and back: $(win)"
hand click 200 50 2; sleep 1.5; echo "two clicks: $(win)"; shot 2-twice; state "zoomed"
hand click 200 50 2; sleep 1.5; echo "two clicks again: $(win)"; place > /dev/null
hand key cmd+t; sleep 1; state "cmd+t"
hand key cmd+w; sleep 1; state "cmd+w"
hand key cmd+shift+t; sleep 1; state "cmd+shift+t"
hand key ctrl+tab; sleep 0.8; state "ctrl+tab"; hand key cmd+1; sleep 0.8; state "cmd+1"
hand key cmd+,; sleep 1.5; state "cmd+,"; shot 3-settings
hand key 'cmd+['; sleep 1; state "cmd+["
hand key cmd+f; sleep 0.8; state "cmd+f"; echo 'return [document.activeElement?.tagName, document.activeElement?.placeholder]' | page
hand text "الصلاة"; sleep 1.5; echo 'return document.activeElement?.value' | page; shot 4-find
hand key cmd+a; sleep 0.3; hand key cmd+x; sleep 0.3; echo 'return ["cut", document.activeElement?.value]' | page; hand key cmd+v; sleep 0.5; echo 'return ["pasted", document.activeElement?.value]' | page
hand key cmd+z; sleep 0.4; echo 'return ["undone", document.activeElement?.value]' | page; hand key cmd+shift+z; sleep 0.4; echo 'return ["done again", document.activeElement?.value]' | page
hand key esc; sleep 0.5; hand key esc; sleep 0.5; state "esc"
hand key ctrl+cmd+f; sleep 3; state "the whole screen"; win; shot 5-full
hand key esc; sleep 2.5; state "esc in the whole screen"; win; shot 6-afteresc
[ "$(echo 'return document.body.classList.contains("macfull")' | page)" = true ] && { hand key ctrl+cmd+f; sleep 3; win; }
for i in 1 2 3 4 5 6; do hand key cmd+w; sleep 0.9; echo "cmd+w $i: $(win)"; [ "$(win)" = "," ] && break; done
echo "front: $(osascript -e 'tell application "System Events" to name of first process whose frontmost is true')"; shot 7-away
osascript -e 'tell application "Khizana" to activate' ; sleep 1.5; echo "brought back: $(win)"
open "$APP"; sleep 1.5; echo "opened again: $(win)"; pgrep -x Khizana | wc -l; shot 8-back
hand key cmd+m; sleep 1.5; echo "cmd+m: $(win)"; osascript -e 'tell application "System Events" to tell process "Khizana" to get value of attribute "AXMinimized" of window 1'; open "$APP"; sleep 1.5; echo "from the Dock: $(win)"
hand key cmd+h; sleep 1; echo "hidden: $(osascript -e 'tell application "System Events" to visible of process "Khizana"')"; open "$APP"; sleep 1; echo "shown: $(osascript -e 'tell application "System Events" to visible of process "Khizana"')"
state end
