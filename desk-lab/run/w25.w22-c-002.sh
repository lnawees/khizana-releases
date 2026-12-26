# the Store's package, 1.1.0 build 23 (219862a): a book's link and a notice's, Khizana closed, stand beside the windows left open; «سياسة الخصوصية»
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
while [ ! -f "$DESK/out/b-003/exit.txt" ]; do sleep 2; done; tail -3 "$DESK/out/b-003/log.txt"
w port 9333; w screen 1600 900; w close 2>/dev/null; sleep 1
mkdir -p "$DESK/aside"; [ -d "$APPDATA/Khizana" ] && mv "$APPDATA/Khizana" "$DESK/aside/lib-$(date +%s)"; mkdir -p "$APPDATA/Khizana"; cp "$DESK/rel/desk-lab/files/library.sqlite" "$APPDATA/Khizana/"
J="$DESK/js"; mkdir -p "$J"
cat > "$J/quiet.js" <<'P'
localStorage['khizana.firsts'] = JSON.stringify({ off: true }); localStorage['khizana.guide'] = '"1.1"'; localStorage['khizana.usage'] = JSON.stringify({ off: true });
const { store } = await import('/js/state.js'); store.set('welcomed', true); store.set('notifAsked', true); return 'quiet';
P
cat > "$J/now.js" <<'P'
const { S } = await import('/js/state.js');
return A.n + ': ' + JSON.stringify({ view: S.view, list: !!S.libList, book: S.reader?.detail?.summary?.title, part: S.reader?.part, idx: S.reader?.idx, into: Math.round(document.querySelector('.main')?.scrollTop ?? -1), dlg: S.dialog?.kind, tabs: [...document.querySelectorAll('.wtab')].map((x) => (x.classList.contains('on') ? '*' : '') + x.innerText.replace(/\s+/g, ' ').trim().slice(0, 30)) });
P
cat > "$J/go.js" <<'P'
const { S } = await import('/js/state.js'); S.dialog = null; const { api } = await import('/js/api.js'); const { openBook } = await import('/js/reader.js'); const l = await api('books', {}), b = (Array.isArray(l) ? l : l.books)[A.b];
if (A.w) { const W = await import('/js/windows.js'); W.newWindow(); await new Promise((r) => setTimeout(r, 900)); }
await openBook(b.id, 0, A.p); await new Promise((r) => setTimeout(r, 900)); if (A.y) { document.querySelector('.main').scrollBy(0, A.y); await new Promise((r) => setTimeout(r, 2200)); } return b.title;
P
page() { node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$J/$1.js")" "${2:-{\}}"; }
now() { page now "{\"n\":\"$1\"}"; }
kept() { python - <<'P'
import os, sqlite3
c = sqlite3.connect('file:' + os.path.join(os.environ['APPDATA'], 'Khizana', 'library.sqlite').replace('\\', '/') + '?mode=ro', uri=True)
for k, v in c.execute("select key, value from meta where key = 'session_open'"): print('  kept', v[:330])
P
}
end() { taskkill //F //IM Khizana.exe //T 2>&1 | head -2; sleep 1; }
cat > "$J/news.js" <<'P'
const n = JSON.parse(localStorage['khizana.news'] || '{}'); return String((n.items || [])[0]?.id ?? '');
P
cat > "$J/panel.js" <<'P'
const { S } = await import('/js/state.js'); return JSON.stringify({ menu: S.menu, open: S.npOpen, shown: !!document.querySelector('.newspanel'), view: S.view });
P
cat > "$J/about.js" <<'P'
const { S } = await import('/js/state.js'); S.menu = null; const { actions } = await import('/js/actions.js'); actions.about(document.createElement('b')); await new Promise((r) => setTimeout(r, 700)); return String(!!document.querySelector('.dialog .privbtn'));
P
cat > "$J/priv.js" <<'P'
document.querySelector('.dialog .privbtn').click(); return 'pressed';
P
w open; sleep 5; page quiet; w close; w open; sleep 7; w place 40 30 1300,800; now "0 first"
page go '{"b":0,"p":3}'; page go '{"b":1,"p":12,"w":1}'; now "1 two books open"
echo "-- a book's link, Khizana closed"; w close; w link "khizana://book/1513/1/10"; sleep 14; now "2 the link's book beside them"; w look 2-link
echo "-- opened by itself"; w close; w open; sleep 9; now "3 as it was"
ID=$(page news); echo "-- a notice's link ($ID), Khizana closed"; w close; w link "khizana://news/$ID"; sleep 12; now "4 the notice, the windows behind"; page panel; w look 4-notice
echo "-- «سياسة الخصوصية»"; page about; w look 5-about; page priv; sleep 6; w look 6-privacy; w close; w who
