. "$TOOLS/mac/mac.sh"
# macOS 27, build 42: a file chosen by hand in the Mac's own window, a folder, one dropped from the desktop; a PDF enlarged by two fingers and moved; «احفظ PDF» asks where
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
have() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return S.view + " | " + (Array.isArray(b) ? b : b.books).map((x) => x.title).join(" · ")' | page)"; }
W="$HOME/Documents/كتب للتجربة"; APP="$DESK/app-42/Khizana.app"
ear; down; books; up; named | cut -c1-20; echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page; place 1440 860 > /dev/null; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 0.8
have "at first"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; S.bulk = null; actions.add(); return 1' | page; sleep 1; shot 0-add
echo 'document.querySelector("main [data-act=addmany]").click(); await new Promise((r) => setTimeout(r, 900)); const b = document.querySelector("main [data-act=bulkpick]"); if (!b) return "no button"; setTimeout(() => b.click(), 60); return "pressed"' | page; sleep 3; shot 1-panel
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, name} of windows' 2>&1 | cut -c1-200
hand key cmd+shift+g; sleep 1.8; hand text "$W/كتاب نصي.txt"; sleep 1; shot 2-goto; hand key return; sleep 1.8; shot 3-chosen; hand key return; sleep 5; shot 4-added; have "a file chosen"
echo "-- a file dropped from the desktop"
rm -f "$HOME/Desktop/كتاب الإفلات.docx"; cp "$W/كتاب وورد.docx" "$HOME/Desktop/كتاب الإفلات.docx"; sleep 2.5
X=$(osascript -e 'tell application "Finder" to get desktop position of item "كتاب الإفلات.docx" of desktop' 2>/dev/null | tr -d ' '); [ -n "$X" ] || X=1860,80; echo "at $X"
hand drag ${X%,*} ${X#*,} 700 520 1600 500; sleep 6; shot 5-dropped; have "a file dropped"
echo "-- a PDF beside its text"
mkdir -p "$BOX/Downloads2"; cp "$DESK/rel/desk-lab/files/keys.pdf" "$BOX/Downloads2/keys.pdf"
echo "const { S } = await import('/js/state.js'); const { api } = await import('/js/api.js'); S.dialog = null; const s = await api('add_book', { book: { title: 'كتاب مع نسخته', authors: ['الشيخ مرتضى الأنصاري'], editors: [], category: 'الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['$BOX/Downloads2/keys.pdf'], keep_pdf: true }); S.scroll = false; const { openBook } = await import('/js/reader.js'); await openBook(s.book ?? s.id, 0, 0); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import('/js/actions.js'); if (!document.querySelector('.pdfpane')) await actions.pdf(document.createElement('button')); return 'opened'" | page
for i in $(seq 60); do [ "$(echo 'return !!document.querySelector(".pdfpane input")' | page)" = true ] && break; sleep 0.6; done; sleep 2.5; shot 6-pdf
z() { echo "$1: $(echo 'const b = document.querySelector(".pdfbody"), p = document.querySelector(".pdfpages"), g = document.querySelector(".pdfpages .pg"); return JSON.stringify({ page: document.querySelector(".pdfpane input")?.value, wide: Math.round(g?.getBoundingClientRect().width ?? 0), left: Math.round(b.scrollLeft), top: Math.round(b.scrollTop), at: Math.round(g?.getBoundingClientRect().left ?? 0) })' | page)"; }
z "at first"; hand pinch 360 460 1.8; sleep 2; z "two fingers spread"; shot 7-larger; hand swipe 360 460 -200 -160 12 1; sleep 1.5; z "moved"; shot 8-moved; hand pinch 360 460 0.5; sleep 2; z "two fingers together"; shot 9-smaller
echo "-- a book saved as PDF: the Mac asks where"
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /الأول/.test(x.title)); await openBook(b.id, 0, 0); const E = await import("/js/export.js"); return Object.keys(E).filter((k) => /pdf|dlg|open|export/i.test(k)).join(" ")' | page
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
down; date -u +%T
