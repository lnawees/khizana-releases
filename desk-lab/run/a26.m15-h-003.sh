. "$TOOLS/mac/mac.sh"
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null
echo 'const { api } = await import("/js/api.js"); const { S } = await import("/js/state.js"); const { openBook } = await import("/js/reader.js"); const b = await api("books", {}), l = Array.isArray(b) ? b : b.books; await openBook(l[0].id, 0, 2); window.WL = []; if (!window.WLon) { window.WLon = 1; addEventListener("wheel", (e) => { const o = { t: Math.round(e.timeStamp), x: Math.round(e.deltaX * 10) / 10, y: Math.round(e.deltaY * 10) / 10, wd: e.wheelDeltaY, can: e.cancelable, on: (e.target.className || e.target.tagName).toString().slice(0, 20), own: !e.isTrusted }; setTimeout(() => { o.off = e.defaultPrevented; }, 0); window.WL.push(o); }, { capture: true, passive: true }); } return "ok"' | page
wl() { echo 'const w = window.WL; window.WL = []; return w.length + " steps: " + w.slice(0, 9).map((o) => `${o.x},${o.y}${o.off ? " off" : ""}${o.can ? "" : " fixed"}${o.own ? " own" : ""} on ${o.on}`).join(" | ") + " … " + w.slice(-3).map((o) => `${o.x},${o.y}${o.off ? " off" : ""}`).join(" | ")' | page; }
sleep 1; state opened
hand swipe 480 400 0 -300 12 1; sleep 1.2; state "down by two fingers"; wl
hand swipe 480 400 0 300 12 1; sleep 1.2; state "up by two fingers"; wl
hand notch 480 400 -3 3; sleep 0.8; state "a mouse's wheel"; wl
hand notch 480 400 3 3; sleep 0.8; state "a mouse's wheel up"; wl
echo 'const m = document.querySelector(".main"); const c = getComputedStyle(m); return [m.className, m.scrollHeight, m.clientHeight, m.scrollWidth, m.clientWidth, m.offsetWidth, m.offsetHeight, c.overflowX, c.overflowY, [...m.querySelectorAll("*")].filter((x) => x.getBoundingClientRect().left < m.getBoundingClientRect().left + 0).slice(0, 5).map((x) => x.className + " " + x.getBoundingClientRect().left)]' | page
shot 1-now
