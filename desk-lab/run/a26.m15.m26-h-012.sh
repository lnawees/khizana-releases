. "$TOOLS/mac/mac.sh"
# build 3: the printed books' pages, moving the window under the first-time guides, words kept under Ctrl with a click, files saved where the reader says
for i in $(seq 200); do [ -f "$DESK/app-3/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-3 "$DESK/app.path" && break; sleep 3; done; APP=$(cat "$DESK/app.path"); echo "$APP"
ear; down; books; up; place > /dev/null
quiet() { echo 'localStorage["khizana.firsts"] = JSON.stringify({ off: true }); const { store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); document.querySelector(".fst-layer")?.remove(); return "quiet"' | page; }
echo "-- under the first-time guide"
echo 'const F = await import("/js/firsts.js"); F.firstsAgain(); F.firstCheck(); await new Promise((r) => setTimeout(r, 1500)); return { layer: !!document.querySelector(".fst-layer") }' | page; shot 1-guide
hand drag 300 50 460 150 900 200; sleep 0.8; echo "moved under a guide: $(win)"; place > /dev/null; echo 'return { layer: !!document.querySelector(".fst-layer") }' | page; quiet; down; up; place > /dev/null
echo "-- the two printed books"
D="$BOX/Documents"; mkdir -p "$D"; find "$D" -name "*.pdf" -exec mv {} "$DESK/aside/" \;
{ echo "const A = { dir: '$D', sep: '/' };"; cat "$DESK/rel/desk-lab/files/pdfs.js"; } | T=150 page; cp "$D"/*.pdf "$OUT/" 2>/dev/null
for f in "$D"/*.pdf; do echo "$(basename "$f"): $(mdls -raw -name kMDItemNumberOfPages "$f" 2>/dev/null) pages, $(stat -f %z "$f") bytes"; done
echo "-- words kept under Ctrl with a click"
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); S.dialog = null; const { openBook } = await import("/js/reader.js"); const Z = await import("/js/pagezoom.js"); Z.setPage(1); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 3); return "ok"' | page; sleep 1.5
word() { echo 'const m = document.querySelector(".main").getBoundingClientRect(); const a = [...document.querySelectorAll(".paper p, .paper .ln, .paper span")].find((x) => { const r = x.getBoundingClientRect(); return r.top > m.top + 60 && r.bottom < m.bottom - 80 && x.textContent.trim().length > 30; }); if (!a) return "480 400"; const w = document.createTreeWalker(a, 4); let t; while ((t = w.nextNode()) && t.length < 12); const g = document.createRange(); g.setStart(t, 4); g.setEnd(t, 6); const r = g.getBoundingClientRect(); return Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31)' | page; }
ctx() { echo 'const { S } = await import("/js/state.js"); return { menu: !!S.ctx, chosen: String(getSelection()).slice(0, 60), shown: [...document.querySelectorAll(".ctx")].map((x) => x.innerText.replace(/\s+/g, " ").slice(0, 60)) }' | page; }
P=$(word); set -- $P; echo "a word at $P"; hand ctrlclick $P; sleep 0.9; echo "ctrl on a word: $(ctx)"; hand key esc; sleep 0.5
hand drag $1 $2 $(($1 - 170)) $(($2 + 36)) 700; sleep 0.9; echo "chosen: $(ctx)"; hand ctrlclick $(($1 - 100)) $(($2 + 36)); sleep 0.9; echo "ctrl over them: $(ctx)"; shot 2-ctrl; hand key esc; sleep 0.5; echo "esc: $(ctx)"
echo "-- a copy of everything, where the reader says"
echo 'const { actions } = await import("/js/actions.js"); await actions.backupdlg(); await new Promise((r) => setTimeout(r, 500)); setTimeout(() => document.querySelector("[data-act=dobackup]").click(), 50); return "asked"' | page; sleep 3; shot 3-save; hand key return; sleep 4; shot 4-saved
echo 'const { S } = await import("/js/state.js"); return { kind: S.dialog?.kind, done: S.dialog?.done, saved: S.dialog?.saved, busy: S.dialog?.busy, error: document.querySelector(".toast, .error, .notice")?.innerText }' | page
ls -la ~/Documents ~/Desktop ~/Downloads 2>&1 | grep -v "^total" | cut -c1-140; find ~/Documents ~/Desktop ~/Downloads -name "*.khizana" 2>/dev/null | head -3
win; ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
