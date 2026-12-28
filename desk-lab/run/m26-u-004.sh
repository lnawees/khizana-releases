# the window that stands white after it was opened again by «activate»: how far did its page get
. "$TOOLS/mac/mac.sh"
echo 'const r = {}; r.state = document.readyState; r.url = location.href; r.kids = document.body.children.length; r.html = document.body.innerHTML.slice(0, 300); r.js = performance.getEntriesByType("resource").map((e) => e.name.split("/").pop() + ":" + Math.round(e.responseEnd)).slice(-14); r.up = Math.round(performance.now()); r.ls = Object.keys(localStorage).length; return r' | page
echo 'try { await import("/js/state.js"); return "state in"; } catch (e) { return "state: " + e + " " + (e.stack || "").slice(0, 300); }' | T=10 page
echo 'const o = []; for (const m of ["api", "state", "selkeep", "pieces", "session", "reader", "app"]) { o.push(m + ": " + await Promise.race([import(`/js/${m}.js`).then(() => "in", (e) => String(e)), new Promise((f) => setTimeout(() => f("waits"), 1500))])); } return o' | T=20 page
echo 'const T = window.__TAURI__?.core; if (!T) return "no tauri"; const go = (c, a) => Promise.race([T.invoke(c, a).then((x) => "ok " + JSON.stringify(x).slice(0, 80), (e) => "err " + JSON.stringify(e).slice(0, 160)), new Promise((f) => setTimeout(() => f("waits"), 3000))]); return [await go("place_info"), await go("books")]' | T=10 page
ps -o pid,etime,command -p $(pgrep -x Khizana); tail -8 "$DESK/ear.log" | cut -c1-400
pkill -f "mac/rest.py"; echo "the old walk ended"
