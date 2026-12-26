. "$TOOLS/mac/mac.sh"
# build 15: where the time of a start goes: the process, the page, its scripts, its first drawing
ear; APP="$DESK/app-15/Khizana.app"
now() { python3 -c 'import time; print(int(time.time() * 1000))'; }
for i in 1 2 3; do
  down; sleep 3; A=$(now); open -n "$APP"
  for k in $(seq 200); do echo 'const m = document.querySelector("main"); return !!m && m.innerText.trim().length > 40' | T=2 page 2>/dev/null | grep -q true && break; sleep 0.05; done; B=$(now)
  echo "start $i: words seen after $((B - A)) ms"
  echo "const A = $A, t = performance.timing, at = (x) => (x ? x - A : 0), res = performance.getEntriesByType('resource'); return { page: Math.round(performance.timeOrigin - A), html: at(t.responseEnd), parsed: at(t.domInteractive), scripts: at(t.domContentLoadedEventEnd), loaded: at(t.loadEventEnd), paint: performance.getEntriesByType('paint').map((p) => p.name + ' ' + Math.round(performance.timeOrigin - A + p.startTime)), resources: res.length, last: Math.round(Math.max(0, ...res.map((r) => r.responseEnd))), longest: res.map((r) => [r.name.split('/').pop().slice(0, 28), Math.round(r.startTime), Math.round(r.duration)]).sort((a, b) => b[2] - a[2]).slice(0, 10) }" | page
  ps -axo lstart,etime,time,comm | grep -i "khizana\|WebKit" | grep -v grep | cut -c1-140 | head -6
done
uptime; date -u +%T
