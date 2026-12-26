. "$TOOLS/mac/mac.sh"
# build 2 on an English Mac: Ctrl with a click and the right button, moving the window beside TextEdit's, a change just before the end, menus
ear; echo "$APP"; defaults read -g AppleLanguages | tr -d '\n'; echo; down; books; up; named > /dev/null; down; up; place > /dev/null; sleep 1
echo 'const { S } = await import("/js/state.js"); return { dlg: S.dialog?.kind, mac: window.KHIZANA_MAC }' | page
echo "-- the window moved by its strip (0 31): held 0.1 s, then 0.6 s"
hand drag 300 50 460 150 900 120; sleep 0.8; echo "160 100 after 0.1 s: $(win)"; place > /dev/null; hand drag 300 50 460 150 900 700; sleep 0.8; echo "160 100 after 0.7 s: $(win)"; place > /dev/null
hand drag 300 50 460 150 200 60; sleep 0.8; echo "160 100 quickly: $(win)"; place > /dev/null
open -a TextEdit; sleep 2; hand key cmd+n; sleep 1.5
te() { osascript -e 'tell application "System Events" to tell process "TextEdit" to get position of window 1' 2>&1; }
osascript -e 'tell application "System Events" to tell process "TextEdit" to set position of window 1 to {0, 31}'; sleep 0.6; echo "TextEdit $(te)"; hand drag 300 41 460 141 900 120; sleep 0.8; echo "160 100 after 0.1 s: $(te)"
osascript -e 'tell application "System Events" to tell process "TextEdit" to set position of window 1 to {0, 31}'; sleep 0.6; hand drag 300 41 460 141 200 60; sleep 0.8; echo "160 100 quickly: $(te)"; osascript -e 'tell application "TextEdit" to quit saving no'; sleep 1
osascript -e 'tell application id "org.khizanalibrary.app" to activate'; sleep 0.8
echo "-- a click with ctrl, the right button"
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); S.dialog = null; const { openBook } = await import("/js/reader.js"); const Z = await import("/js/pagezoom.js"); Z.setPage(1); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 3); return "ok"' | page; sleep 1.5
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper p, .paper .ln, .paper span")].find((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 80 && x.textContent.trim().length > 30; }); if (!a) return "480 400"; const w = document.createTreeWalker(a, 4); let t; while ((t = w.nextNode()) && t.length < 12); const g = document.createRange(); g.setStart(t, 4); g.setEnd(t, 6); const r = g.getBoundingClientRect(); return Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31)' | page; }
ctx() { echo 'const { S } = await import("/js/state.js"); return { menu: !!S.ctx, words: S.ctx?.text?.slice?.(0, 40), chosen: String(getSelection()).slice(0, 60), shown: [...document.querySelectorAll(".ctx, .ctxmenu, [data-menu]")].map((x) => x.innerText.replace(/\s+/g, " ").slice(0, 160)) }' | page; }
P=$(word); set -- $P; echo "a word at $P"
hand ctrlclick $P; sleep 0.9; echo "ctrl+click: $(ctx)"; shot 1-ctrlclick; hand key esc; sleep 0.5
hand right $P; sleep 0.9; echo "right: $(ctx)"; shot 2-right; hand key esc; sleep 0.5
hand drag $1 $2 $(($1 - 170)) $(($2 + 36)) 700; sleep 0.9; echo "chosen: $(ctx)"; hand right $(($1 - 100)) $(($2 + 36)); sleep 0.9; echo "right over the chosen: $(ctx)"; shot 3-over; hand key esc; sleep 0.5; echo "esc: $(ctx)"
hand ctrlclick $(($1 - 100)) $(($2 + 36)); sleep 0.9; echo "ctrl over them: $(ctx)"; hand key esc; sleep 0.4; hand click $1 $(($2 + 90)); sleep 0.5
echo "-- a change, and the end at once"
echo 'const { S, store } = await import("/js/state.js"); store.set("trial", 1); return "set 1"' | page; sleep 1.2
echo 'const { store } = await import("/js/state.js"); store.set("trial", 2); setTimeout(() => window.__TAURI_INTERNALS__.invoke("plugin:event|emit", { event: "none" }).catch(() => {}), 0); return "set 2"' | page; hand key cmd+q
S0=$(python3 -c 'import time; print(time.time())'); for i in $(seq 60); do pgrep -x Khizana > /dev/null || break; sleep 0.05; done; python3 -c "import time; print('ended after', round(time.time() - $S0, 2))"
up; echo 'const { store } = await import("/js/state.js"); return { trial: store.get("trial") }' | page
echo 'const { store } = await import("/js/state.js"); store.set("trial", 3); return "set 3"' | page; osascript -e 'tell application id "org.khizanalibrary.app" to quit'; for i in $(seq 60); do pgrep -x Khizana > /dev/null || break; sleep 0.05; done
up; echo 'const { store } = await import("/js/state.js"); return { trial: store.get("trial") }' | page; win
log show --last 2m --style compact --predicate 'process == "Khizana" AND (messageType == error OR messageType == fault)' 2>/dev/null | grep -v "intents\|linkd\|SafeBrowsing\|launchservicesd\|RunningBoard" | tail -12 | cut -c1-240
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
