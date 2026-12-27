. "$TOOLS/mac/mac.sh"
# macOS 27, build 42: a file dropped from the desktop (looked at while it is on the way); two fingers over a PDF with Khizana in front
APP="$DESK/app-42/Khizana.app"; ear; pgrep -x Khizana > /dev/null || up; W="$HOME/Documents/كتب للتجربة"
front() { osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null 2>&1; sleep 0.8; }
have() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return S.view + " | " + (Array.isArray(b) ? b : b.books).map((x) => x.title).join(" · ")' | page)"; }
place 1440 860 > /dev/null; front; echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page
[ -e "$HOME/Desktop/كتاب الإفلات.docx" ] || cp "$W/كتاب وورد.docx" "$HOME/Desktop/كتاب الإفلات.docx"; ls "$HOME/Desktop"
echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; S.bulk = null; actions.add(); await new Promise((r) => setTimeout(r, 700)); document.querySelector("main [data-act=addmany]").click(); return S.view' | page; sleep 1.2
X=$(osascript -e 'tell application "Finder" to get desktop position of item "كتاب الإفلات.docx" of desktop' 2>/dev/null | tr -d ' '); echo "at $X"
screencapture -x -t jpg "$OUT/0-screen.jpg"
( for i in 1 2 3 4; do sleep 0.65; screencapture -x -t jpg "$OUT/1-way-$i.jpg"; done ) & shots=$!
hand drag ${X%,*} ${X#*,} 700 520 2400 700; wait $shots; sleep 5; screencapture -x -t jpg "$OUT/2-after.jpg"; have "dropped"
echo "-- pressed by its picture, a little higher and lower"
for dy in -22 18; do
  Y=$((${X#*,} + dy)); echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; S.bulk = null; actions.add(); await new Promise((r) => setTimeout(r, 700)); document.querySelector("main [data-act=addmany]").click(); return S.view' | page > /dev/null; sleep 1
  ( sleep 1.9; screencapture -x -t jpg "$OUT/3-way$dy.jpg" ) & hand drag ${X%,*} $Y 700 520 2400 700; sleep 5; have "dropped from $dy"; screencapture -x -t jpg "$OUT/4-after$dy.jpg"
done
echo "-- a PDF beside its text, Khizana in front"
front
echo "const { S } = await import('/js/state.js'); const { api } = await import('/js/api.js'); S.dialog = null; S.bulk = null; const l = await api('books', {}), b = (Array.isArray(l) ? l : l.books).find((x) => /نسخته/.test(x.title)); if (!b) return 'no book'; S.scroll = false; const { openBook } = await import('/js/reader.js'); await openBook(b.id, 0, 0); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import('/js/actions.js'); if (!document.querySelector('.pdfpane')) await actions.pdf(document.createElement('button')); return 'opened'" | page
for i in $(seq 60); do [ "$(echo 'return !!document.querySelector(".pdfpane input")' | page)" = true ] && break; sleep 0.6; done; sleep 2.5
echo 'window.__g = []; for (const k of ["gesturestart", "gesturechange", "gestureend", "wheel"]) addEventListener(k, (e) => window.__g.push(k + ":" + (e.scale ?? Math.round(e.deltaY))), { capture: true, passive: true }); return 1' | page
z() { echo "$1: $(echo 'const b = document.querySelector(".pdfbody"), g = document.querySelector(".pdfpages .pg"); const s = window.__g.splice(0); return JSON.stringify({ page: document.querySelector(".pdfpane input")?.value, wide: Math.round(g?.getBoundingClientRect().width ?? 0), left: Math.round(b.scrollLeft), top: Math.round(b.scrollTop), said: s.length + " " + s.slice(0, 4).join(" ") + " … " + s.slice(-2).join(" ") })' | page)"; }
z "at first"; hand pinch 360 460 1.8; sleep 2; z "two fingers spread"; shot 5-larger; hand swipe 360 460 0 -300 12 1; sleep 1.5; z "moved down"; hand pinch 360 460 0.5; sleep 2; z "two fingers together"; shot 6-smaller
echo "-- and with the Finder in front"; osascript -e 'tell application "Finder" to activate'; sleep 1; z "at first"; hand pinch 360 460 1.8; sleep 2; z "two fingers spread"; hand swipe 360 460 0 -300 12 1; sleep 1.5; z "moved down"
rm -f "$HOME/Desktop/كتاب الإفلات.docx"; down; date -u +%T
