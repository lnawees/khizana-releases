# the Store's package, 1.1.0 build 21: WIN-5, STO-11: it opens where it was after its ✕, after a sudden end, and after the Store's update
export PYTHONIOENCODING=utf-8
w() { bash "$TOOLS/win.sh" "$@"; }
while [ ! -f "$DESK/out/b-002/exit.txt" ]; do sleep 2; done; tail -3 "$DESK/out/b-002/log.txt"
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
w open; sleep 5; page quiet; w close; w open; sleep 5; w place 40 30 1300,800; now "0 first"
page go '{"b":0,"p":3}'; page go '{"b":1,"p":12,"w":1}'; page go '{"b":2,"p":6,"w":1,"y":160}'; now "1 three books open"; kept; w look 1-before
echo "-- its ✕"; w close; kept; w open; sleep 6; now "2 after its ✕"; w look 2-after-close
echo "-- a page further, then a sudden end"; page go '{"b":2,"p":9,"y":120}'; end; w open; sleep 6; now "3 after a sudden end"; w look 3-after-end
echo "-- the Store's update while it is open"; cd "$KZ/app"; node windows-store/pack.mjs ../target/release/Khizana.exe "$DESK/pkg" 22; env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win-sign.ps1")" -Folder "$(cygpath -w "$DESK/pkg")" | tail -2
page go '{"b":2,"p":14,"y":60}'; w install "$(cygpath -w "$(ls "$DESK"/pkg/Khizana-*-22-store.msix)")"; sleep 2; w open; sleep 6; now "4 after the update"
echo "-- the page's store thrown away"; w close; P="$LOCALAPPDATA/org.khizanalibrary.app/EBWebView/Default/Local Storage"; ls "$P" 2>&1 | head -3; mv "$P" "$DESK/aside/ls-$(date +%s)"; w open; sleep 7; now "5 without the page's store"; page quiet > /dev/null; w look 5
echo "-- a link while closed"; w close; w link "khizana://book/1513/1/10"; sleep 14; now "6 a link opens it"; w look 6; w close; w who
