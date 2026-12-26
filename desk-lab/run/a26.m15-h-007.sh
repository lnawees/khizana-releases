. "$TOOLS/mac/mac.sh"
# what a Mac tells the page of a click with ctrl, and of the right button; the keys that scroll, after a click; words chosen by dragging
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); S.dialog = null; const { openBook } = await import("/js/reader.js"); const Z = await import("/js/pagezoom.js"); Z.setPage(1); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 3); window.EL = []; if (!window.ELon) { window.ELon = 1; for (const k of ["pointerdown", "mousedown", "contextmenu", "pointerup", "mouseup", "click", "auxclick", "dragstart", "selectstart"]) window.addEventListener(k, (e) => window.EL.push(`${k}${e.button != null ? " b" + e.button : ""}${e.ctrlKey ? " ctrl" : ""} @${Math.round(e.timeStamp) % 100000}`), true); } return "ok"' | page
sleep 1.5
el() { echo 'const w = window.EL; window.EL = []; const { S } = await import("/js/state.js"); return w.join(" | ") + " → menu " + JSON.stringify(S.ctx)?.slice(0, 80)' | page; }
el > /dev/null
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper p, .paper .ln, .paper span")].find((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 80 && x.textContent.trim().length > 30; }); if (!a) return "480 400"; const w = document.createTreeWalker(a, 4); let t; while ((t = w.nextNode()) && t.length < 12); const r = document.createRange(); r.setStart(t, 5); r.setEnd(t, 7); const b = r.getBoundingClientRect(); return Math.round(b.left + b.width / 2) + " " + Math.round(b.top + b.height / 2 + 31)' | page; }
P=$(word); echo "a word at $P"; set -- $P
hand ctrlclick $P; sleep 0.8; echo "ctrl+click: $(el)"; shot 1-ctrlclick; hand key esc; sleep 0.5
hand right $P; sleep 0.8; echo "right: $(el)"; shot 2-right; hand key esc; sleep 0.5; el > /dev/null
hand click $P; sleep 0.6; echo "click: $(el)"
hand key down; sleep 0.5; state "arrow down after a click"; hand key space; sleep 0.8; state "space"; hand key up; sleep 0.5; state "arrow up"; hand key end; sleep 1; state "end"; hand key home; sleep 1; state "home"
P=$(word); set -- $P; el > /dev/null
hand drag $1 $2 $(($1 - 170)) $(($2 + 36)) 700; sleep 0.9; echo "drag: $(el)"; state "words chosen by dragging"; shot 3-dragged
hand key cmd+c; sleep 0.8; echo "clipboard: $(LANG=en_US.UTF-8 pbpaste)"; osascript -e 'clipboard info'
hand right $(($1 - 100)) $(($2 + 36)); sleep 0.8; state "the right button over them"; shot 4-menu; hand key esc
