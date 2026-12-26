. "$TOOLS/mac/mac.sh"
# the three books, a name, no tips: then the trackpad, the mouse and the keys over a book
ear; pgrep -x Khizana > /dev/null || up
echo 'for (const [k, v] of Object.entries({ usage: { name: "علي", off: true }, welcomed: true, firsts: { off: true }, notifAsked: true })) localStorage.setItem("khizana." + k, JSON.stringify(v)); return "named"' | page
sleep 2; down; books; up; place
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); const { openBook } = await import("/js/reader.js"); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 5); return [S.welcome, l.map((x) => x.title)]' | page
sleep 1.5; state opened; shot 1-book
hand swipe 480 400 0 -300 12 1; sleep 1.2; state "scrolled down by two fingers"
hand swipe 480 400 0 -900 14 1; sleep 1.2; state "and further"; shot 2-scrolled
hand swipe 480 400 260 6 10 1; sleep 1.2; state "two fingers to the right"
hand swipe 480 400 -260 6 10 1; sleep 1.2; state "two fingers to the left"
hand notch 480 400 -3 3; sleep 0.8; state "a mouse's wheel"
hand pinch 480 400 1.5; sleep 1; state "fingers spread"; shot 3-larger
hand pinch 480 400 0.6; sleep 1; state "fingers closed"
hand key cmd+=; sleep 0.8; state "cmd+="; hand key cmd+-; sleep 0.8; state "cmd+-"; hand key cmd+0; sleep 0.8; state "cmd+0"
hand key right; sleep 0.8; state "arrow right"; hand key left; sleep 0.8; state "arrow left"; hand key space; sleep 0.8; state "space"
P=$(echo 'const a = [...document.querySelectorAll("article p, .paper p")].find((x) => { const r = x.getBoundingClientRect(); return r.top > 120 && r.top < 520 && x.textContent.length > 40; }); if (!a) return "480 400"; const r = document.createRange(); const w = document.createTreeWalker(a, 4); const t = w.nextNode(); r.setStart(t, 3); r.setEnd(t, 6); const b = r.getBoundingClientRect(); return Math.round(b.left + b.width / 2) + " " + Math.round(b.top + b.height / 2 + 31)' | page); echo "a word at $P"
hand click $P 2; sleep 0.8; state "a word chosen"; shot 4-word
hand key cmd+c; sleep 0.8; echo "clipboard: $(LANG=en_US.UTF-8 pbpaste)"; osascript -e 'clipboard info'
hand key esc; sleep 0.5; hand click 40 660; sleep 0.4
hand ctrlclick $P; sleep 0.8; state "ctrl and a click"; shot 5-ctrlclick; hand key esc; sleep 0.6
hand right $P; sleep 0.8; state "the right button"; shot 6-right; hand key esc; sleep 0.4; state "after esc"
