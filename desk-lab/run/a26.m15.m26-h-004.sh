. "$TOOLS/mac/mac.sh"
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); const { openBook } = await import("/js/reader.js"); const Z = await import("/js/pagezoom.js"); Z.setPage(1); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 2); return "ok"' | page
sleep 1.2; state opened
hand swipe 480 400 0 -300 12 1; sleep 1.2; state "down by two fingers, with a glide"
hand swipe 480 400 0 -300 12; sleep 0.8; state "down, no glide"
hand swipe 480 400 0 300 12 1; sleep 1.2; state "up by two fingers"
hand swipe 480 400 0 -2400 20 1; sleep 2; state "far down"; shot 1-far
hand pinch 480 400 1.5; sleep 1; state "fingers spread"; shot 2-larger
echo 'const Z = await import("/js/pagezoom.js"); const m = document.querySelector(".main"); return ["page size", Z.pageShown(), m.scrollWidth, m.clientWidth, m.scrollLeft]' | page
hand swipe 480 400 0 -200 10 1; sleep 1; state "down, larger"; hand swipe 480 400 200 0 10 1; sleep 1; echo 'const m = document.querySelector(".main"); return ["sideways", m.scrollLeft, document.body.className]' | page
hand pinch 480 400 0.5; sleep 1; echo 'const Z = await import("/js/pagezoom.js"); return ["page size", Z.pageShown()]' | page; state "fingers closed"
hand key cmd+=; sleep 0.8; echo 'const Z = await import("/js/pagezoom.js"); return ["cmd+=", Z.pageShown()]' | page; hand key cmd+0; sleep 0.8; echo 'const Z = await import("/js/pagezoom.js"); return ["cmd+0", Z.pageShown()]' | page
hand key cmd+-; sleep 0.8; echo 'const Z = await import("/js/pagezoom.js"); return ["cmd+-", Z.pageShown()]' | page; hand key cmd+0; sleep 0.8
hand key right; sleep 0.8; state "arrow right"; hand key left; sleep 0.8; state "arrow left"; hand key down; sleep 0.6; state "arrow down"; hand key space; sleep 0.8; state "space"; hand key pagedown; sleep 0.8; state "page down"; hand key end; sleep 1; state "end"; hand key home; sleep 1; state "home"
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper p, .paper .ln, .paper span")].find((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 80 && x.textContent.trim().length > 30; }); if (!a) return "480 400"; const w = document.createTreeWalker(a, 4); let t; while ((t = w.nextNode()) && t.length < 12); const r = document.createRange(); r.setStart(t, 5); r.setEnd(t, 7); const b = r.getBoundingClientRect(); return Math.round(b.left + b.width / 2) + " " + Math.round(b.top + b.height / 2 + 31)' | page; }
P=$(word); echo "a word at $P"
hand click $P 2; sleep 0.8; state "a word chosen"; shot 3-word
hand key cmd+c; sleep 0.8; echo "clipboard: $(LANG=en_US.UTF-8 pbpaste)"; osascript -e 'clipboard info'
hand key esc; sleep 0.6; state "esc"; set -- $P; hand drag $1 $2 $(($1 - 160)) $(($2 + 34)) 500; sleep 0.8; state "words chosen by dragging"; shot 4-dragged
hand key cmd+c; sleep 0.8; echo "clipboard: $(LANG=en_US.UTF-8 pbpaste)"
hand key esc; sleep 0.6; hand ctrlclick $P; sleep 0.8; state "ctrl and a click"; shot 5-ctrlclick; hand key esc; sleep 0.6
hand right $P; sleep 0.8; state "the right button"; shot 6-right; hand key esc; sleep 0.6; state "after esc"
hand swipe 480 400 -300 4 10 1; sleep 1.5; state "two fingers to the left"; shot 7-back
