. "$TOOLS/mac/mac.sh"
# a file chosen by hand in the Mac's own window; a book's print downloaded and read
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
W="$HOME/Documents/كتب للتجربة"; echo "$APP"
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null; osascript -e 'tell application id "org.khizanalibrary.app" to activate'; sleep 0.5
echo "-- files chosen by hand"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; S.bulk = null; actions.add(); await new Promise((r) => setTimeout(r, 700)); document.querySelector("main [data-act=addmany]").click(); await new Promise((r) => setTimeout(r, 900)); return [S.view, [...document.querySelectorAll("main [data-act]")].map((b) => b.dataset.act + ":" + b.innerText.trim().slice(0, 24)).join(" | ")]' | page
echo 'const b = document.querySelector("main [data-act=bulkpick]"); if (!b) return "no button"; setTimeout(() => b.click(), 60); return "pressed"' | page; sleep 3; shot 1-panel
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, name} of windows' 2>&1 | cut -c1-200
hand key cmd+shift+g; sleep 1.8; hand text "$W/كتاب نصي.txt"; sleep 1; shot 2-goto; hand key return; sleep 1.8; shot 3-chosen; hand key return; sleep 5; shot 4-added
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return [S.view, (Array.isArray(b) ? b : b.books).map((x) => x.title)]' | page
echo "-- the print of a book"
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); if (!b) return "no book"; await openBook(b.id, 0, 8); return [b.id, b.title]' | page; sleep 2; shot 5-read
echo 'const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); await new Promise((r) => setTimeout(r, 1200)); const b = [...document.querySelectorAll(".pdfpane button")].find((x) => x.textContent.trim() === "نزّل"); if (b) b.click(); return [!!b, document.querySelector(".pdfpane")?.innerText.slice(0, 80)]' | page
until_ 'return !!document.querySelector(".pdfpane canvas")' 90; sleep 3; shot 6-print
echo 'const c = [...document.querySelectorAll(".pdfpane canvas")], r = document.querySelector(".pdfpane").getBoundingClientRect(); return [c.length, c.slice(0, 3).map((x) => x.width + "x" + x.height + " in " + Math.round(x.getBoundingClientRect().width)), devicePixelRatio, [r.x, r.y, r.width, r.height].map(Math.round)]' | page
hand swipe 240 400 0 -500 12 1; sleep 1.5; shot 7-print-down; hand pinch 240 400 1.6; sleep 1.8; shot 8-print-larger; hand swipe 240 400 0 -300 12 1; sleep 1.5; shot 9-larger-down
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana
