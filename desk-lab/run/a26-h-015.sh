. "$TOOLS/mac/mac.sh"
# build 5: the narrow bar beside a print; tabs dragged; a link opened outside; a backup brought back by hand; night, calm reading, the full screen
for i in $(seq 280); do grep -q app-5 "$DESK/app.path" && [ -f "$DESK/app-5/Khizana.app/Contents/_CodeSignature/CodeResources" ] && break; sleep 3; done; APP=$(cat "$DESK/app.path"); echo "$APP"
mid() { echo "const e = [...document.querySelectorAll('$1')].find((x) => x.getBoundingClientRect().width > 1); if (!e) return ''; const r = e.getBoundingClientRect(); return Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31)" | page; }
press() { local p; p=$(mid "$1"); if [ -n "$p" ]; then hand click $p; else echo "NOT THERE: $1"; fi; sleep "${2:-0.5}"; }
quiet() { echo 'localStorage["khizana.firsts"] = JSON.stringify({ off: true }); const { store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); document.querySelector(".fst-layer")?.remove(); return "quiet"' | page; }
ear; down; up; quiet; down; up; place 1280 700 > /dev/null; win
echo "-- the bar beside a print"
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); if (!b) return "no book"; await openBook(b.id, 0, 8); await new Promise((r) => setTimeout(r, 900)); const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); return "open"' | page; sleep 3
box() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const l = document.querySelector(".rsearch2"); return { w: Math.round(l.getBoundingClientRect().width), caret: document.activeElement?.dataset?.search || document.activeElement?.tagName, typed: l.querySelector("input").value, menu: S.menu, scope: S.reader?.scope, found: S.reader?.search?.hits?.length, bar: document.body.className.match(/bar-\d+/g) }' | page)"; }
box "at rest"; shot 01-bar; press ".rsearch2"; box "pressed"; shot 02-open; press ".sb-scope"; box "its choice"; shot 03-scope
press ".sb-scopemenu [data-v=all]"; box "in all books"; press ".sb-scope"; press ".sb-scopemenu [data-v=book]"; box "in this book"
echo 'const i = document.querySelector(".rsearch2 input"); i.focus(); return document.execCommand("insertText", false, "المهر")' | page; hand key return; sleep 1.5; box "found"; shot 04-found
hand key esc; sleep 0.6; box "esc"; hand key cmd+f; sleep 0.5; box "cmd+f"; hand key esc; sleep 0.4; box "esc again"
press '.rtop2 [data-menu="raa"]'; shot 05-aa; hand key esc; sleep 0.3
echo "-- tabs dragged"
tabs() { echo 'return [...document.querySelectorAll(".wtab")].map((x) => x.innerText.trim().replace(/\s+/g, " ").slice(0, 24) + (x.classList.contains("on") ? " *" : "") + " @" + Math.round(x.getBoundingClientRect().x))' | page; }
hand key cmd+t; sleep 1; hand key cmd+t; sleep 1; tabs
A=$(mid ".wtab.on"); B=$(echo 'const r = document.querySelector(".wtab").getBoundingClientRect(); return Math.round(r.right - 20) + " " + Math.round(r.y + r.height / 2 + 31)' | page); echo "from $A to $B"
hand drag $A $B 900 150; sleep 1; tabs; shot 06-tabs; win
echo "-- a link outside"
echo 'const { openLink } = await import("/js/api.js"); await openLink("https://khizanalibrary.org/"); return "asked"' | page; sleep 6; osascript -e 'tell application "System Events" to get name of first process whose frontmost is true' 2>&1; shot 07-link
osascript -e 'tell application "Safari" to quit' 2>&1; sleep 1; osascript -e 'tell application id "org.khizanalibrary.app" to activate'; sleep 1
echo "-- a backup brought back by hand"
find ~/Documents -name "*.khizana" 2>/dev/null | head -2; F=$(find ~/Documents -name "*.khizana" 2>/dev/null | head -1)
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); await actions.home?.(); S.dialog = null; actions.restoredlg(); await new Promise((r) => setTimeout(r, 600)); const b = document.querySelector("[data-act=pickbackup]"); if (!b) return "no button"; setTimeout(() => b.click(), 50); return "asked"' | page; sleep 3; shot 08-choose
hand key cmd+shift+g; sleep 1.8; hand text "$F"; sleep 1; hand key return; sleep 1.8; hand key return; sleep 3; shot 09-plan
echo 'const { S } = await import("/js/state.js"); const b = document.querySelector("[data-act=dorestore]"); if (b) setTimeout(() => b.click(), 50); return { kind: S.dialog?.kind, path: !!S.dialog?.path, plan: S.dialog?.plan ? Object.keys(S.dialog.plan) : null, button: !!b }' | page; sleep 4
echo 'const { S } = await import("/js/state.js"); return { done: S.dialog?.done, busy: S.dialog?.busy, said: document.querySelector(".toast, .error")?.innerText }' | page; shot 10-restored; hand key esc; sleep 0.5
echo "-- night, calm, the full screen"
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 12); const { actions } = await import("/js/actions.js"); if (!S.night) actions.night(); return "night"' | page; sleep 1.5; shot 11-night
press '.rtop2 [data-act="calm"]' 1.5; state calm; shot 12-calm; hand key ctrl+cmd+f; sleep 2.5; state "calm, full"; shot 13-calm-full; hand key esc; sleep 2.5; state "esc"; win; shot 14-esc
hand key ctrl+cmd+f; sleep 2.5; win; state "toggled"; shot 15-after
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); if (S.night) actions.night(); return S.night' | page
echo "-- words chosen in a printed page"
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper .pl, .paper p")].filter((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 120 && x.textContent.trim().length > 30; })[0]; if (!a) return "700 400"; const r = a.getBoundingClientRect(); return Math.round(r.right - 30) + " " + Math.round(r.y + r.height / 2 + 31)' | page; }
P=$(word); set -- $P; echo "at $P"; hand drag $1 $2 $(($1 - 300)) $(($2 + 70)) 800; sleep 0.9; shot 16-chosen
echo 'const r = getSelection().getRangeAt(0).getClientRects(); return { font: document.querySelector(".paper .pl") ? "printed" : "plain", dpr: devicePixelRatio, n: r.length, first: [...r].slice(0, 12).map((x) => [x.x, x.y, x.width, x.height].map((v) => Math.round(v * 100) / 100).join(" ")) }' | page
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; echo end
