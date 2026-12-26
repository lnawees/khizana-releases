. "$TOOLS/mac/mac.sh"
# build 6: WIN-5, STO-11 on a Mac: Khizana opens where it was after ⌘Q, after a sudden end, and with its window closed
for i in $(seq 400); do [ -f "$DESK/app-6/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-6 "$DESK/app.path" && break; sleep 3; done; APP=$(cat "$DESK/app.path"); echo "$APP"
ear; down; books; up; place > /dev/null
quiet() { echo 'localStorage["khizana.firsts"] = JSON.stringify({ off: true }); localStorage["khizana.guide"] = "\"1.1\""; localStorage["khizana.usage"] = JSON.stringify({ off: true }); const { S, store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); S.dialog = null; S.welcome = null; (await import("/js/app.js")).render?.(); document.querySelector(".fst-layer")?.remove(); return "quiet"' | page; }
quiet; down; up; place > /dev/null
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const { W } = await import("/js/windows.js").then((m) => ({ W: m.W || {} })); return JSON.stringify({ view: S.view, list: !!S.libList, book: S.reader?.detail?.summary?.title, part: S.reader?.part, idx: S.reader?.idx, into: Math.round(document.querySelector(".main, .rmain")?.scrollTop ?? -1), pdf: !!document.querySelector(".pdfpane"), dlg: S.dialog?.kind, tabs: [...document.querySelectorAll(".wtab")].map((x) => (x.classList.contains("on") ? "*" : "") + x.innerText.replace(/\s+/g, " ").trim().slice(0, 30)) })' | page)"; }
kept() { python3 - "$BOX/Library/Application Support/Khizana/library.sqlite" <<'P'
import json, sqlite3, sys
c = sqlite3.connect('file:' + sys.argv[1].replace(' ', '%20') + '?mode=ro', uri=True)
for k, v in c.execute("select key, value from meta where key like 'session_%'"): print('  kept', k, v[:420])
P
}
go() { echo "const { S } = await import('/js/state.js'); S.dialog = null; const { api } = await import('/js/api.js'); const { openBook } = await import('/js/reader.js'); const l = await api('books', {}), b = (Array.isArray(l) ? l : l.books)[$1]; await openBook(b.id, 0, $2); await new Promise((r) => setTimeout(r, 700)); return b.title" | page; }
now "0 first"
go 0 3; hand key cmd+t; sleep 1; go 1 12; hand key cmd+t; sleep 1; go 2 6; sleep 1
hand notch 480 420 -4 3; sleep 2.5; now "1 three books open"; kept; shot 1-before
echo "-- ⌘Q"; hand key cmd+q; for i in $(seq 20); do pgrep -x Khizana > /dev/null || break; sleep 0.3; done; pgrep -x Khizana > /dev/null && echo "still open"; kept
up; sleep 2; now "2 after ⌘Q"; shot 2-after-quit
echo "-- the second window, a page further, then a sudden end"
hand key cmd+2; sleep 1.5; now "3 the second window"; hand notch 480 420 -4 4; sleep 2; now "3b rolled"
pkill -9 -x Khizana; sleep 1; up; sleep 2; now "4 after a sudden end"; shot 4-after-kill
echo "-- quit within a moment of a change"
hand key cmd+1; sleep 1.2; hand notch 480 420 -4 2; sleep 0.25; hand key cmd+q; for i in $(seq 20); do pgrep -x Khizana > /dev/null || break; sleep 0.3; done; kept; up; sleep 2; now "5 after a quick ⌘Q"; shot 5
echo "-- the window closed by its red button, then brought back; closed and ended"
place > /dev/null; hand click 20 50; sleep 1.5; echo "windows: $(win)"; open -a "$APP"; sleep 1.5; echo "windows: $(win)"; now "6 back from the Dock"
place > /dev/null; hand click 20 50; sleep 1; osascript -e 'tell application id "org.khizanalibrary.app" to quit' 2>&1; for i in $(seq 20); do pgrep -x Khizana > /dev/null || break; sleep 0.3; done; up; sleep 2; win; now "7 closed, ended, opened"; shot 7
echo "-- the web page's store thrown away (a power cut empties it)"
down; find "$BOX/Library/WebKit" -name "localstorage.sqlite3*" -o -name "*.localstorage*" 2>/dev/null | head; mkdir -p "$DESK/aside/webkit"; mv "$BOX/Library/WebKit" "$DESK/aside/webkit/$(date +%s)"; up; sleep 3; now "8 without the page's store"; echo 'return Object.keys(localStorage).length + " " + localStorage["khizana.firsts"]' | page; shot 8
echo "-- a link while closed"
down; open "khizana://book/1513/1/10"; sleep 9; now "9 a link opens Khizana"; shot 9
down; ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
