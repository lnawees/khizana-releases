# the mushaf's unseen words against the drawn ones: where the system's handles come to stand
for i in $(seq 200); do [ -e /tmp/lab/out/b-034/exit.txt ] && break; sleep 3; done
bash "$TOOLS/ask.sh" pad <<'J'
const { S } = await import('/js/state.js'); S.welcome = null; const R = await import('/js/reader.js');
await R.openBook(1000003442, 0, 3); await new Promise((f) => setTimeout(f, 6000));
const nap = (ms) => new Promise((f) => setTimeout(f, ms));
const C = await import('/js/mushaf-core.js');
const o = { view: S.view, fonts: [document.fonts.check('32px Amiri'), document.fonts.check('32px Amiri', 'ابت')], words: [] };
const el = [...document.querySelectorAll('.mushaf')].find((e) => { const r = e.getBoundingClientRect(); return r.width && r.left > -10 && r.left < innerWidth && e.querySelector('.mw'); });
if (!el) return { ...o, none: document.body.className, n: document.querySelectorAll('.mushaf').length };
o.mn = el.dataset.mn;
const f1 = (x) => +x.toFixed(1);
for (const w of el.querySelectorAll('.mw')) { const b = w.getBoundingClientRect(), t = w.firstChild, s = t.data.trimEnd(), g = document.createRange(); g.setStart(t, 0); g.setEnd(t, s.length); const q = [...g.getClientRects()], l = Math.min(...q.map((x) => x.left)), r = Math.max(...q.map((x) => x.right)); if (o.words.length < 60) o.words.push([s, w.dataset.v, f1(b.left), f1(b.right), f1(b.left - l), f1(r - b.right), f1(q[0].height), f1(b.height)]); }
o.font = getComputedStyle(el.querySelector('.mw')).fontFamily + ' ' + getComputedStyle(el.querySelector('.mw')).fontSize;
return o;
J
bash "$TOOLS/ask.sh" pad <<'J'
const C = await import('/js/mushaf-core.js'); const ok = C.chooseVerse(4, 2, 20); await new Promise((f) => setTimeout(f, 900));
const g = getSelection().rangeCount ? getSelection().getRangeAt(0) : null;
return { ok, text: String(getSelection()).slice(-30), rects: g && [...g.getClientRects()].slice(-6).map((r) => [r.left, r.right, r.top, r.height].map((x) => +x.toFixed(1))), msel: [...document.querySelectorAll('.msel i')].map((e) => e.style.cssText) };
J
xcrun simctl io "$(cat /tmp/pad.udid)" screenshot --type=jpeg /tmp/lab/out/d-011/held.jpg >/dev/null 2>&1; ls /tmp/lab/out/d-011
