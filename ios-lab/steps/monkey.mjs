// A finger that presses, draws and turns at random for a while, and an eye on what should never be: an error of the page's, a tap
// that is lost, a page wider than the screen or empty, a window off the screen, a page held still with no window over it.
//   SEED=7 COUNT=120 go.sh phone monkey
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

// what would take away, send, print, download much, or leave Khizana
const NOT = new Set(`dodelete doshelfdel dopersondel dopdfdelall doreset resetsure resetdlg dorestore restoredlg pickbackup dobackup backupdlg dorun rungo dobundle bundle dlall dlact netadd netaddall netaddmany netadds bigdlgo doset adfix adadopt
 placepoint placepick placehome placego placeforget placedlg placewhat placeagain moveinstall moveget moveyes sharenative sharewhole shareapp sharego share expopt notesexport resexport doresexport doexport exportdlg prpdf prword prwordgo prpdfgo doupdate showupdate
 showfile rpdfdl pdfget pdfgetgo pdfgetweb pdfgetfile pdfgetopen pdfgetfind net netrefresh refreshall add addmany prpick prfiles prfontfile prfontadd bibsettings openweb faropen dosendreport dosendprint suggestedit dosuggest shrmsend shrmreport askdelete annremove
 shelfdel shrdelyes pdfclearjobs runstop dorunstop recover klibsend qtoffstop dodlallstop personsave personadd welgo about update dodefaults rmfile dotxt txtdlg prfontdrop adremove admremove notedel markdel libfall uiscale`.split(/\s+/));
const LISTEN = `if (!window.__mk) { window.__mk = { errs: [], clicks: [] }; addEventListener('error', (e) => __mk.errs.push(e.message + ' @' + String(e.filename).split('/').pop() + ':' + e.lineno)); addEventListener('unhandledrejection', (e) => __mk.errs.push('promise: ' + String(e.reason?.stack || e.reason).slice(0, 300))); addEventListener('click', (e) => { const a = e.target.closest?.('[data-act],[data-menu],input,textarea,select'); __mk.clicks.push(a ? a.dataset.act || a.dataset.menu || a.dataset.in || a.tagName : '-'); }, true);
    // (what became of each finger, and where the page stood still: told with a tap that was lost)
    const put = (x) => { __mk.ev.push(Math.round(performance.now()) + ' ' + x); if (__mk.ev.length > 140) __mk.ev.splice(0, 40); }; __mk.ev = []; const name = (e) => { const t = e.target; return t?.nodeType === 1 ? t.tagName.toLowerCase() + (t.closest('[data-act]')?.dataset.act || t.dataset?.in ? '[' + (t.closest('[data-act]')?.dataset.act || t.dataset.in) + ']' : '') : 'doc'; };
    for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointercancel', 'click', 'contextmenu', 'focusin', 'resize']) addEventListener(k, (e) => put(k + ' ' + name(e) + (e.defaultPrevented ? ' prevented' : '') + (e.isTrusted ? '' : ' ours')), true);
    document.addEventListener('selectionchange', () => put('selection ' + String(getSelection()).length)); let sc = 0; addEventListener('scroll', () => { const n = performance.now(); if (n - sc > 200) put('scroll'); sc = n; }, true);
    let last = performance.now(); const tick = () => { const n = performance.now(); if (n - last > 90) put('stood still ' + Math.round(n - last) + ' ms'); last = n; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    new MutationObserver((ms) => { const n = ms.reduce((a, m) => a + m.addedNodes.length + m.removedNodes.length, 0); if (n > 3) put('drawn ' + n); }).observe(document.getElementById('app'), { childList: true, subtree: true }); }
  // (a tap on what still glides only stops it, the rows of covers too)
  const at = () => scrollY + '|' + [...document.querySelectorAll('body *')].filter((e) => (e.scrollHeight > e.clientHeight + 4 && e.scrollTop) || (e.scrollWidth > e.clientWidth + 4 && e.scrollLeft)).map((e) => Math.round(e.scrollLeft) + ',' + e.scrollTop.toFixed(1)).join() + '|' + [...document.querySelectorAll('.overlay')].map((o) => o.firstElementChild?.getBoundingClientRect().top).join(); for (let i = 0, a = at(), same = 0; i < 60; i++) { await new Promise((f) => setTimeout(f, 80)); const b = at(); if (a === b) { if (++same > 3) break; } else same = 0; a = b; }
  const vis = (e) => { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return null; const x = r.x + r.width / 2, y = r.y + r.height / 2; if (x < 2 || y < 2 || x > innerWidth - 2 || y > innerHeight - 2) return null; const t = document.elementFromPoint(x, y); if (!t || !(e === t || e.contains(t))) return null; const o = t.closest('[data-act],[data-menu],input,textarea,select'); return o === e ? [Math.round(x), Math.round(y)] : null; };
  const { S } = await import('/js/state.js'), box = [...document.querySelectorAll('.overlay')].at(-1)?.firstElementChild, b = box?.getBoundingClientRect(), app = document.getElementById('app');
  const acts = [...document.querySelectorAll('[data-act],[data-menu],input:not([type=file]),textarea')].map((e) => { const p = vis(e); return p && !e.disabled ? { a: e.dataset.act || e.dataset.menu || 'in:' + (e.dataset.in || e.type || ''), v: e.dataset.v || '', t: (e.innerText || e.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').slice(0, 18), x: p[0], y: p[1] } : null; }).filter(Boolean);
  const out = { view: S.view, dlg: S.dialog?.kind || '', menu: !!S.menu, w: innerWidth, h: innerHeight, over: document.documentElement.scrollWidth - innerWidth, sx: Math.round(scrollX), past: Math.round(scrollY - Math.max(0, document.scrollingElement.scrollHeight - innerHeight)), errs: __mk.errs.splice(0), clicks: __mk.clicks.splice(0), words: (app?.innerText || '').trim().length, held: getComputedStyle(document.body).position === 'fixed' && !document.querySelector('.overlay, .drawer, .sheet'), box: b && b.width ? [b.left, b.top, b.right, b.bottom].map(Math.round) : null, wait: document.body.classList.contains('onwait'), typing: /INPUT|TEXTAREA/.test(document.activeElement?.tagName || ''), acts };
  return out;`;
function dice(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const WORDS = ['الصلاة', 'مفهوم الشرط', 'كربلاء', 'ما'];
export default (d) => [
  ['at random', async () => {
    const seed = +(process.env.SEED || 1), n = +(process.env.COUNT || 100), r = dice(seed), pick = (l) => l[Math.floor(r() * l.length)], trail = [], bad = new Map(), did = {};
    await d.open(); await d.place(); await past(d);
    if (process.env.SIDE) { await d.turn('LANDSCAPE'); await nap(1200); } // (SIDE=1: held on its side from the first move)
    let L = await d.js(LISTEN), empty = 0, side = !!process.env.SIDE;
    const say = async (what) => { const k = what.slice(0, 70); if (bad.has(k)) { bad.get(k).n++; return; } bad.set(k, { n: 1 }); console.log(`     !! ${what}\n        after: ${trail.slice(-7).join(' > ')}`); try { await d.shot(`odd-${bad.size}`); } catch { /* no picture */ } };
    for (let i = 0; i < n; i++) {
      const x = r(); let what = '', press = null;
      try {
        if (x < 0.62) {
          const list = L.acts.filter((a) => !NOT.has(a.a)); const a = list.length ? pick(list) : null;
          if (!a) { what = 'home'; await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); }
          else { what = `${a.a}${a.v ? '=' + a.v : ''} «${a.t}»`; press = a; await d.tap(a.x, a.y); if (a.a.startsWith('in:') && r() < 0.7) { await nap(500); await d.type(pick(WORDS) + (r() < 0.5 ? '\n' : '')).catch(() => {}); } }
        } else if (x < 0.8) { const up = r() < 0.65, a = L.h * (0.3 + r() * 0.4), by = L.h * (0.15 + r() * 0.3), ms = 60 + r() * 400; what = `draw ${up ? 'up' : 'down'}`; const X = L.w * (0.25 + r() * 0.5); await d.draw([[X, up ? a + by / 2 : a - by / 2], [X + 4, up ? a - by / 2 : a + by / 2, ms]]); }
        else if (x < 0.86) { const to = r() < 0.5; what = `draw ${to ? 'right' : 'left'}`; const y = L.h * (0.3 + r() * 0.4); await d.draw([[L.w * (to ? 0.3 : 0.75), y], [L.w * (to ? 0.75 : 0.3), y + 6, 90 + r() * 200]]); }
        else if (x < 0.92) { what = 'back by the edge'; const y = L.h * (0.3 + r() * 0.4); await d.draw([[L.w - 3, y], [L.w * 0.35, y + 8, 160 + r() * 200]]); }
        else if (x < 0.95) { what = 'held'; await d.press(L.w * (0.3 + r() * 0.4), L.h * (0.3 + r() * 0.4), 750); }
        else if (x < 0.965) { side = !side; what = side ? 'on its side' : 'upright'; await d.turn(side ? 'LANDSCAPE' : 'PORTRAIT').catch((e) => { what += ` (${e.message.slice(0, 40)})`; side = !side; }); await nap(600); await d.place(); }
        else { what = 'home'; await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); }
      } catch (e) { what += ` ! ${String(e.message).slice(0, 80)}`; }
      trail.push(what); did[what.split(/[ =]/)[0]] = (did[what.split(/[ =]/)[0]] || 0) + 1;
      await nap(420 + r() * 500);
      const was = L; try { L = await d.js(LISTEN, 12e3); } catch (e) { await say(`no answer from the page: ${e.message}`); await d.open(); await d.place(); await nap(2500); L = await d.js(LISTEN); continue; }
      if (L.w !== was.w || L.h !== was.h) await d.place().catch(() => {}); // (the clock's bar came or went, as a page takes the whole screen: the page stands elsewhere)
      for (const e of L.errs) if (!/^(Uncaught )?ResizeObserver loop /.test(e)) await say(`error: ${e}`); // (told at the next frame: nothing breaks, usage.js NOISE)
      if (press && !L.clicks.length && !was.typing && press.a !== 'in:pgslide') { await say(`a tap was lost: ${press.a} «${press.t}» in ${was.view}/${was.dlg}`); console.log('        ' + (await d.js(`return window.__mk.ev.slice(-46).join(' | ') + ' | now ' + Math.round(performance.now())`).catch((e) => e.message))); }
      if (L.over > 1 && !(L.view === 'reader' && L.over < 40)) await say(`wider than the screen by ${L.over}: ${L.view}/${L.dlg}`);
      if (L.sx) await say(`moved aside by ${L.sx}: ${L.view}/${L.dlg}`);
      // (a page thrown past its end comes back by itself; one that believes it stands there answers no finger, 2026-12-27)
      if (L.past > 1) { await nap(1500); const M = await d.js(LISTEN); if (M.past > 1) await say(`the page believes itself ${M.past} px past its end: ${M.view}/${M.dlg}`); L = M; }
      if (L.held) await say(`held still with no window over it: ${L.view}`);
      if (L.box && (L.box[3] < 60 || L.box[1] > L.h - 40 || L.box[0] < -2 || L.box[2] > L.w + 2)) { await nap(700); const M = await d.js(LISTEN); if (M.box && (M.box[3] < 60 || M.box[1] > M.h - 40 || M.box[0] < -2 || M.box[2] > M.w + 2)) await say(`a window off the screen: ${M.dlg || '-'} ${M.box} of ${M.w}x${M.h}`); L = M; }
      if (L.words < 12) { empty++; if (empty === 2) await say(`an empty page: ${L.view}/${L.dlg}`); if (empty > 4) { await d.open(); await d.place(); await nap(2500); L = await d.js(LISTEN); empty = 0; } } else empty = 0;
    }
    if (side) await d.turn('PORTRAIT').catch(() => {});
    if (bad.size) throw new Error(`${bad.size} odd things in ${n}: ${[...bad].map(([k, v]) => `${v.n}× ${k}`).join(' | ')}`);
    return { did };
  }],
];
