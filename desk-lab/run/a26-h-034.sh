. "$TOOLS/mac/mac.sh"
# build 15: how long a start takes, what Khizana costs at rest (home page, a book, put away), and on a Mac set to dark
ear; APP="$DESK/app-15/Khizana.app"; down; sleep 3
now() { python3 -c 'import time; print(int(time.time() * 1000))'; }
for i in 1 2 3; do
  A=$(now); open -n "$APP"
  for k in $(seq 200); do echo 'const m = document.querySelector("main"); return !!m && m.innerText.trim().length > 40' | T=2 page 2>/dev/null | grep -q true && break; sleep 0.05; done
  echo "start $i: $(( $(now) - A )) ms to a page with its words"; sleep 2; [ $i = 3 ] || { down; sleep 2; }
done
rest() { local P=$(pgrep -x Khizana); echo "$1: $(for i in 1 2 3; do ps -axo pid,ppid,%cpu,rss,comm | awk -v p="$P" '$1 == p { printf "Khizana %s%% %d MB  ", $3, $4 / 1024 } /WebKit.WebContent|WebKit.GPU|WebKit.Networking/ { n = $5; sub(/.*WebKit\./, "", n); sub(/\.xpc.*/, "", n); if ($3 > 0.2 || $4 > 60000) printf "%s %s%% %d MB  ", n, $3, $4 / 1024 }'; echo -n "| "; sleep 4; done)"; }
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { actions } = await import("/js/actions.js"); localStorage.setItem("khizana.keepBack", JSON.stringify("close")); actions.drhome(document.createElement("button")); return 1' | page
sleep 12; rest "home page at rest"
echo 'const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books)[0]; await openBook(b.id, 0, 2); return b.title' | page
sleep 12; rest "a book at rest"
osascript -e 'tell application "System Events" to tell process "Khizana" to click button 1 of window 1' > /dev/null 2>&1; sleep 10; rest "put away"
open "$APP"; sleep 2
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to true' 2>&1; sleep 2; shot 1-dark-book
echo 'const { actions } = await import("/js/actions.js"); actions.drhome(document.createElement("button")); return matchMedia("(prefers-color-scheme: dark)").matches' | page; sleep 1.5; shot 2-dark-home
echo 'const { S } = await import("/js/state.js"); const { render } = await import("/js/app.js"); S.night = true; render(); return document.body.className' | page; sleep 1.5; shot 3-dark-night
echo 'const { S } = await import("/js/state.js"); const { render } = await import("/js/app.js"); S.night = false; render(); return document.body.className' | page
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to false' 2>&1; sleep 2; shot 4-light-again
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; uptime; date -u +%T
