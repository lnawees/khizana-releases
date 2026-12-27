. "$TOOLS/mac/mac.sh"
# macOS 27, build 42: a copy of everything saved and brought back in the Mac's own windows; tabs dragged; a link opened outside; words chosen, ctrl with a click, the right button; night
APP="$DESK/app-42/Khizana.app"; ear; pgrep -x Khizana > /dev/null || up
front() { osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null 2>&1; sleep 0.8; }
mid() { echo "const e = [...document.querySelectorAll('$1')].find((x) => x.getBoundingClientRect().width > 1); if (!e) return ''; const r = e.getBoundingClientRect(); return Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31)" | page; }
place 1440 860 > /dev/null; front; echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page
echo "-- a copy of everything, where the reader says"
echo 'const { actions } = await import("/js/actions.js"); await actions.backupdlg(); await new Promise((r) => setTimeout(r, 500)); setTimeout(() => document.querySelector("[data-act=dobackup]").click(), 50); return "asked"' | page; sleep 3; shot 01-save; hand key return; sleep 4; shot 02-saved
echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ kind: S.dialog?.kind, done: S.dialog?.done, saved: S.dialog?.saved, busy: S.dialog?.busy, error: document.querySelector(".toast, .error, .notice")?.innerText })' | page | cut -c1-300
F=$(find ~/Documents ~/Desktop ~/Downloads -name "*.khizana" 2>/dev/null | head -1); ls -la "$F" | cut -c1-160
echo "-- brought back"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; actions.restoredlg(); await new Promise((r) => setTimeout(r, 600)); const b = document.querySelector("[data-act=pickbackup]"); if (!b) return "no button"; setTimeout(() => b.click(), 50); return "asked"' | page; sleep 3; shot 03-choose
hand key cmd+shift+g; sleep 1.8; hand text "$F"; sleep 1; hand key return; sleep 1.8; hand key return; sleep 3; shot 04-plan
echo 'const { S } = await import("/js/state.js"); const b = document.querySelector("[data-act=dorestore]"); if (b) setTimeout(() => b.click(), 50); return JSON.stringify({ kind: S.dialog?.kind, path: !!S.dialog?.path, button: !!b })' | page; sleep 4
echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ done: S.dialog?.done, busy: S.dialog?.busy, said: document.querySelector(".toast, .error")?.innerText })' | page | cut -c1-300; shot 05-restored; hand key esc; sleep 0.5
echo "-- words chosen, ctrl with a click, the right button"
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); S.dialog = null; const { openBook } = await import("/js/reader.js"); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 1); return "ok"' | page; sleep 1.5
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper p, .paper .ln, .paper span")].find((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 80 && x.textContent.trim().length > 30; }); if (!a) return "480 400"; const w = document.createTreeWalker(a, 4); let t; while ((t = w.nextNode()) && t.length < 12); const g = document.createRange(); g.setStart(t, 4); g.setEnd(t, 6); const r = g.getBoundingClientRect(); return Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31)' | page; }
ctx() { echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ menu: !!S.ctx, chosen: String(getSelection()).slice(0, 60), shown: [...document.querySelectorAll(".ctx, .selbar, .selmenu")].map((x) => x.innerText.replace(/\s+/g, " ").slice(0, 80)) })' | page; }
P=$(word); set -- $P; echo "a word at $P"; hand ctrlclick $P; sleep 0.9; echo "ctrl on a word: $(ctx)"; hand key esc; sleep 0.5
hand drag $1 $2 $(($1 - 170)) $(($2 + 44)) 700; sleep 0.9; echo "chosen: $(ctx)"; shot 06-chosen; hand right $(($1 - 100)) $(($2 + 44)); sleep 0.9; echo "the right button over them: $(ctx)"; shot 07-right; hand key esc; sleep 0.5; echo "esc: $(ctx)"
echo "-- tabs dragged"
tabs() { echo 'return [...document.querySelectorAll(".wtab")].map((x) => x.innerText.trim().replace(/\s+/g, " ").slice(0, 24) + (x.classList.contains("on") ? " *" : "") + " @" + Math.round(x.getBoundingClientRect().x)).join(" | ")' | page; }
hand key cmd+t; sleep 1.2; tabs; A=$(mid ".wtab.on"); B=$(echo 'const r = document.querySelector(".wtab").getBoundingClientRect(); return Math.round(r.right - 20) + " " + Math.round(r.y + r.height / 2 + 31)' | page); echo "from $A to $B"; hand drag $A $B 900 150; sleep 1.2; tabs; win; shot 08-tabs
echo "-- a link outside"
echo 'const { openLink } = await import("/js/api.js"); await openLink("https://khizanalibrary.org/"); return "asked"' | page; sleep 5; osascript -e 'tell application "System Events" to get name of first process whose frontmost is true' 2>&1; osascript -e 'tell application "Safari" to quit' 2>&1; sleep 1; front
echo "-- night"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; if (!S.night) actions.night(); return "night"' | page; sleep 1.5; shot 09-night; hand key cmd+n; sleep 0.4; echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); if (S.night) actions.night(); return "day"' | page
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; down; date -u +%T
