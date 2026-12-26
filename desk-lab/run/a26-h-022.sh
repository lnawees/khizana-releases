. "$TOOLS/mac/mac.sh"
# build 9 (219862a): a link that starts Khizana stands beside the windows left open (LINK-1, WIN-5); a notice's link; its names and icon
for i in $(seq 500); do [ -f "$DESK/app-9/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-9 "$DESK/app.path" && break; sleep 3; done; APP=$(cat "$DESK/app.path"); echo "$APP"; date -u +%T
ear; down
L="$BOX/Library/Application Support/Khizana"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;; cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"
up; echo 'delete localStorage["lab.noimg"]; return "covers again"' | page; down; up; sleep 1
osascript -e 'tell application "System Events" to tell process "Khizana" to set position of window 1 to {0, 31}' > /dev/null; place > /dev/null
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ view: S.view, book: S.reader?.detail?.summary?.title, part: S.reader?.part, idx: S.reader?.idx, dlg: S.dialog?.kind, menu: S.menu, tabs: [...document.querySelectorAll(".wtab")].map((x) => (x.classList.contains("on") ? "*" : "") + x.innerText.replace(/\s+/g, " ").trim().slice(0, 30)) })' | page)"; }
go() { echo "const { S } = await import('/js/state.js'); S.dialog = null; const { api } = await import('/js/api.js'); const { openBook } = await import('/js/reader.js'); const l = await api('books', {}), b = (Array.isArray(l) ? l : l.books)[$1]; await openBook(b.id, 0, $2); await new Promise((r) => setTimeout(r, 700)); return b.title" | page; }
go 0 3; hand key cmd+t; sleep 1; go 1 2; sleep 1.5; now "1 two books open"
echo "-- ended, then started by a book's link"
down; open "khizana://book/1513/1/10"; sleep 10; now "2 the link's book beside them"; shot 2-link
echo "-- the same link again, Khizana open"; open "khizana://book/1513/1/10"; sleep 4; now "3 again"
echo "-- ended, then started from the Dock"; down; up; sleep 2; now "4 opened by itself"; shot 4
echo "-- ended, then started by a notice's link"
ID=$(echo 'const n = JSON.parse(localStorage["khizana.news"] || "{}"); return String((n.items || [])[0]?.id || "")' | page); echo "notice $ID"
down; open "khizana://news/$ID"; sleep 9; now "5 the notice over the windows"; shot 5-notice
echo "-- the same notice pressed while an online book opens, Khizana open"
echo 'const { S } = await import("/js/state.js"); S.menu = null; S.dialog = null; const { render } = await import("/js/app.js"); render(); return [...document.querySelectorAll(".wtab")].map((x) => x.innerText.trim()).join(" | ")' | page
open "khizana://book/3437/1/40"; sleep 0.9; open "khizana://news/$ID"; sleep 7; now "6 the notice after the book"; shot 6
echo "-- «سياسة الخصوصية» opens in Safari"
echo 'const { S } = await import("/js/state.js"); S.menu = null; const { actions } = await import("/js/actions.js"); actions.about(document.createElement("b")); await new Promise((r) => setTimeout(r, 700)); return !!document.querySelector(".dialog .privbtn")' | page; shot 7-about
echo 'document.querySelector(".dialog .privbtn").click(); return 1' | page; sleep 6; osascript -e 'tell application "Safari" to get URL of front document' 2>&1; shot 8-safari; osascript -e 'tell application "Safari" to quit' 2>&1
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
