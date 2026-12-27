. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# the results as a PDF with the line at every page's foot, a book's PDF, files from Finder (Khizana open, then closed), awake while books come in
for i in $(seq 1200); do [ -f "$DESK/built" ] && break; sleep 2; done; APP=$(cat "$DESK/app.path"); echo "$APP"; ls "$APP/Contents/PlugIns"
ear; down; books; up; quiet; down; up; place > /dev/null; sleep 1; front; touch "$DESK/mark"; now "opened"
echo "-- the results"
echo 'const { S } = await import("/js/state.js"), { render } = await import("/js/app.js"), { searchAll } = await import("/js/results.js"); S.dialog = null; render(); S.q = "التجربة"; await searchAll("التجربة"); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import("/js/actions.js"); actions.resexport(document.createElement("button")); return S.view' | page; sleep 1; shot 1-window
press "[data-act=doresexport]"; sleep 5; shot 2-panel; hand key return; until_ 'const { S } = await import("/js/state.js"); return !!(S.dialog && !S.dialog.busy && S.dialog.done)' 160; now "the results saved"; shot 3-done
echo "-- a book"
echo 'const { S } = await import("/js/state.js"), { render } = await import("/js/app.js"); S.dialog = { kind: "export", id: 1, expKind: "pdf", opts: { notes: true, highlights: true, bookmarks: true }, part: null }; render(); return "window"' | page; sleep 0.8
press "[data-act=doexport]"; sleep 5; shot 4-panel; hand key return; until_ 'const { S } = await import("/js/state.js"); return !!(S.dialog && !S.dialog.busy && S.dialog.done)' 160; now "the book saved"
find ~/Documents ~/Desktop ~/Downloads "$BOX/Documents" -name "*.pdf" -newer "$DESK/mark" -exec ls -la {} \; -exec cp {} "$OUT/" \;; echo "left in its own folder of passing files:"; ls -la "$BOX/tmp" | tail -8
echo "-- files from Finder"
W="$HOME/Documents/كتب للتجربة"; mkdir -p "$W"
python3 - "$W" <<'P'
import sys
p = '\n\n'.join(f'الفصل {i}\nهذا نص للتجربة في الصفحة {i}، وفيه كلام يُقرأ ويُبحث فيه.' for i in range(1, 30))
for n in ('الكتاب الأول.txt', 'الكتاب الثاني.txt', 'الكتاب الثالث.txt'): open(sys.argv[1] + '/' + n, 'w', encoding='utf-8').write(n + '\n\n' + p)
P
echo 'const { S } = await import("/js/state.js"), { render } = await import("/js/app.js"); S.dialog = null; render(); return 1' | page
open -a "$APP" "$W/الكتاب الأول.txt" "$W/الكتاب الثاني.txt"; sleep 4; now "two opened, Khizana open"; shot 5-two; press ".shinway[data-v=books]"; sleep 6; now "to the library"; shot 6-added
down; open -a "$APP" "$W/الكتاب الثالث.txt"; sleep 12; now "one opened, Khizana was closed"; shot 7-closed; press ".shinway[data-v=books]"; sleep 5; now "to the library"
echo "-- awake"
req() { echo "== asked of the Mac, $1:"; pmset -g assertions | grep -iE "khizana|PreventUserIdleSystemSleep  "; }
req "nothing under way"
echo 'const { api } = await import("/js/api.js"); const r = await api("net_add_many", { site: "khizana", ids: Array.from({ length: 160 }, (_, i) => String(i + 1)) }); const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); return JSON.stringify(r).slice(0, 200)' | T=90 page; sleep 6; req "books coming in"
hand key cmd+w; sleep 3; echo "its window closed: $(win) | $(pgrep -x Khizana)"; req "its window closed, books coming in"; open "$APP"; sleep 3
echo 'const { api } = await import("/js/api.js"); const n = await api("net_act_all", { action: "cancel" }); const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); return n + " called off"' | page; sleep 7
echo 'const { pollDownloads } = await import("/js/downloads.js"); await pollDownloads(); const { S } = await import("/js/state.js"); return JSON.stringify([...new Set(S.dl.jobs.map((j) => j.state))])' | page; sleep 2; req "all ended"; shot 8-end
faults 15m
