. "$TOOLS/mac/mac.sh"
# macOS 27, build 42: a file dropped onto Khizana by a small program of ours, and from a Finder window
APP="$DESK/app-42/Khizana.app"; ear; pgrep -x Khizana > /dev/null || up; W="$HOME/Documents/كتب للتجربة"
swiftc -O -suppress-warnings "$TOOLS/mac/dragger.swift" -o "$DESK/dragger" 2>&1 | tail -3
front() { osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null 2>&1; sleep 0.8; }
have() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const b = await api("books", {}); return S.view + " | " + (Array.isArray(b) ? b : b.books).map((x) => x.title).join(" · ")' | page)"; }
place 1440 860 > /dev/null; front; echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; return 1' | page
rm -rf "$DESK/drop"; mkdir -p "$DESK/drop/مجلد للإفلات"; cp "$W/كتاب وورد.docx" "$DESK/drop/كتاب الإفلات.docx"; cp "$W/كتاب نصي.txt" "$DESK/drop/مجلد للإفلات/كتاب من مجلد.txt"
echo "-- on the home page, a file"
echo 'const { goHome } = await import("/js/library.js"); const { actions } = await import("/js/actions.js"); await (goHome ?? actions.home)(); return 1' | page | head -1
"$DESK/dragger" "$DESK/drop/كتاب الإفلات.docx" 1600 300 > "$DESK/dragger.txt" 2>&1 & d=$!; sleep 1.5
( sleep 1.7; screencapture -x -t jpg "$OUT/1-way.jpg" ) & hand drag 1680 345 700 520 2000 400; sleep 5; screencapture -x -t jpg "$OUT/2-after.jpg"; cat "$DESK/dragger.txt"; have "dropped"
kill $d 2>/dev/null; sleep 0.5
echo "-- a folder, on «إضافة كتب»"
front; echo 'const { S } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); S.dialog = null; S.bulk = null; actions.add(); await new Promise((r) => setTimeout(r, 700)); document.querySelector("main [data-act=addmany]").click(); return S.view' | page; sleep 1
"$DESK/dragger" "$DESK/drop/مجلد للإفلات" 1600 300 > "$DESK/dragger.txt" 2>&1 & d=$!; sleep 1.5
( sleep 1.7; screencapture -x -t jpg "$OUT/3-way.jpg" ) & hand drag 1680 345 700 520 2000 400; sleep 5; screencapture -x -t jpg "$OUT/4-after.jpg"; cat "$DESK/dragger.txt"; have "dropped"
kill $d 2>/dev/null
echo "-- and from a Finder window"
cp "$W/كتاب نصي.txt" "$DESK/drop/كتاب الفايندر.txt"
osascript -e "tell application \"Finder\"" -e "activate" -e "open (POSIX file \"$DESK/drop\" as alias)" -e "delay 1.5" -e "set current view of window 1 to list view" -e "set bounds of window 1 to {1450, 300, 1900, 700}" -e "end tell" 2>&1 | head -2; sleep 1.5; screencapture -x -t jpg "$OUT/5-finder.jpg"
osascript -e 'tell application "System Events" to tell process "Finder" to get {name of UI elements of window 1, role of UI elements of window 1}' 2>&1 | cut -c1-300
osascript -e 'tell application "Finder" to close every window' 2>/dev/null; have "at the end"
down; date -u +%T
