. "$TOOLS/mac/mac.sh"
# macOS 27: the printed books' pages, a file chosen by hand, one dropped from the desktop, a book downloaded, read and seen in its print, tabs moved by the mouse, a link outside
for i in $(seq 900); do [ -e "$DESK/built-40" ] && break; sleep 3; done; sleep 2
APP="$DESK/app-41/Khizana.app"; mkdir -p "$DESK/aside"
W="$HOME/Documents/كتب للتجربة"; mkdir -p "$W"; python3 - "$W" <<'P'
import sys, zipfile
d = sys.argv[1]
t = 'كتاب للتجربة من الملفات\n\n' + '\n'.join('هذه فقرة رقم %d من كتاب كُتب للتجربة، وفيها كلام يكفي ليُقرأ في صفحة.' % i for i in range(1, 60))
open(d + '/كتاب نصي.txt', 'w', encoding='utf-8').write(t)
P
printf 'كتاب Word للتجربة\n\nهذه فقرة من ملف (Word).\nوهذه فقرة أخرى منه.\n' > /tmp/w.txt; textutil -convert docx -inputencoding UTF-8 -output "$W/كتاب وورد.docx" /tmp/w.txt; ls -la "$W"
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
W="$HOME/Documents/كتب للتجربة"
ear; down; books; up; echo 'localStorage["khizana.firsts"] = JSON.stringify({ off: true }); const { store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); return "quiet"' | page; sleep 0.7; down; up; place > /dev/null
echo "-- the two printed books"
D="$BOX/Documents"; mkdir -p "$D"; find "$D" -name "*.pdf" -exec mv {} "$DESK/aside/" \;
{ echo "const A = { dir: '$D', sep: '/' };"; cat "$DESK/rel/desk-lab/files/pdfs.js"; } | T=150 page | cut -c1-60; cp "$D"/*.pdf "$OUT/" 2>/dev/null; ls "$OUT"
echo "-- files chosen by hand"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; actions.add(); await new Promise((r) => setTimeout(r, 1200)); return [S.view, [...document.querySelectorAll("main [data-act]")].map((b) => b.dataset.act + ":" + b.innerText.trim().slice(0, 24)).join(" | ")]' | page
echo 'const b = document.querySelector("main [data-act=bulkpick], main [data-act=pick], main [data-act=choosemany], main [data-act=bulk]"); if (!b) return "no button"; b.click(); await new Promise((r) => setTimeout(r, 900)); const { S } = await import("/js/state.js"); return [b.dataset.act, S.view]' | page; sleep 2.5; shot 1-panel
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, name} of windows' 2>&1 | cut -c1-200
echo 'const { S } = await import("/js/state.js"); return S.view + " " + [...document.querySelectorAll("main [data-act]")].map((b) => b.dataset.act).join(" ")' | page | cut -c1-300
hand key cmd+shift+g; sleep 1.8; hand text "$W/كتاب نصي.txt"; sleep 1; shot 2-goto; hand key return; sleep 1.8; shot 3-chosen; hand key return; sleep 5; shot 4-added
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return [S.view, (Array.isArray(b) ? b : b.books).map((x) => x.title)]' | page
if [ "$(system_profiler SPDisplaysDataType 2>/dev/null | grep -c 1920)" -gt 0 ] || [ "$LAB" != a26 ]; then
  echo "-- a file dropped from the desktop"
  cp "$W/كتاب وورد.docx" "$HOME/Desktop/كتاب الإفلات.docx"; sleep 2.5
  I=$(osascript -e 'tell application "System Events" to tell process "Finder" to get {position, size} of every image of group 1 of scroll area 1' 2>&1); echo "icons: $I"; shot 5-desk
  osascript -e 'tell application "Finder" to get desktop position of item "كتاب الإفلات.docx" of desktop' 2>&1
  X=$(osascript -e 'tell application "Finder" to get desktop position of item "كتاب الإفلات.docx" of desktop' 2>/dev/null | tr -d ' '); [ -n "$X" ] || X=1860,80
  hand drag ${X%,*} ${X#*,} 500 420 1600 500; sleep 6; shot 6-dropped
  echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return [S.view, (Array.isArray(b) ? b : b.books).map((x) => x.title)]' | page
fi
echo "-- a book downloaded, read, and its print"
osascript -e 'tell application id "org.khizanalibrary.app" to activate'; sleep 0.6
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { openCard } = await import("/js/online.js"); openCard("1146", "khizana"); return "asked"' | page
until_ 'return !!document.querySelector(".bookcard [data-act=netaddall]")' 40; shot 7-card; echo 'document.querySelector(".bookcard [data-act=netaddall]").click(); return "pressed"' | page
until_ 'const { api } = await import("/js/api.js"); const b = await api("books", {}); return (Array.isArray(b) ? b : b.books).some((x) => /المهر/.test(x.title))' 60; shot 8-got
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); return [b.id, b.title, b.parts]' | page; sleep 2.5; shot 9-read
echo 'const { actions } = await import("/js/actions.js"); await actions.pdf(); await new Promise((r) => setTimeout(r, 1000)); return document.querySelector(".pdfpane")?.innerText.slice(0, 200) ?? "no pane"' | page
until_ 'return !!document.querySelector(".pdfpane canvas")' 90; sleep 3; shot 10-print
echo 'const c = [...document.querySelectorAll(".pdfpane canvas")]; return [c.length, c.slice(0, 3).map((x) => x.width + "x" + x.height + " in " + Math.round(x.getBoundingClientRect().width)), devicePixelRatio, document.querySelector(".pdfpane").getBoundingClientRect().toJSON()]' | page
hand swipe 240 400 0 -500 12 1; sleep 1.5; shot 11-print-down; hand pinch 240 400 1.6; sleep 1.5; shot 12-print-larger
echo "-- tabs moved by the mouse"
order() { echo 'return [...document.querySelectorAll(".wtab")].map((t) => t.innerText.trim().slice(0, 18) + "@" + Math.round(t.getBoundingClientRect().left))' | page; }
hand key cmd+t; sleep 1.2; order; T=$(echo 'const t = [...document.querySelectorAll(".wtab")], c = (x) => { const r = x.getBoundingClientRect(); return Math.round(r.left + r.width / 2) + " " + Math.round(r.top + r.height / 2 + 31); }; return c(t[t.length - 1]) + " " + c(t[0])' | page); echo "from and to: $T"; set -- $T; hand drag $1 $2 $(($3 + 40)) $4 900 300; sleep 1; order; win; shot 13-tabs
echo "-- a link outside"
echo 'const A = await import("/js/api.js"); const f = A.openLink || A.openOutside || A.openLink || A.openUrl || A.openExternal; if (!f) return Object.keys(A).filter((k) => /open|link|url/i.test(k)); await f("https://khizanalibrary.org/privacy"); return "asked"' | page; sleep 4; osascript -e 'tell application "System Events" to get name of every process whose background only is false' 2>&1; shot 14-outside; pkill -x Safari
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
