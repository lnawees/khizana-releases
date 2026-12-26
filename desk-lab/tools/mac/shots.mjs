// The Mac App Store's pictures, taken from the program itself on the lab's sharp screen (sharp.m): shots.mjs <folder> <hand> <windowid> <page,page…>
// The screens are the Windows pictures' own (/mnt/project-files/tools/desk-shots/desk-shots.js); no printed cover shows (hook.js, «lab.noimg»).
import { execFileSync } from 'node:child_process';
const [out, HAND, WID, pages] = process.argv.slice(2), EAR = 'http://127.0.0.1:9200';
const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
const sh = (f, ...a) => execFileSync(f, a.map(String), { encoding: 'utf8' }).trim();
const pid = sh('pgrep', '-x', 'Khizana').split('\n')[0];
const win = () => sh(WID, pid).split(' ').map(Number); // number, x, y, width, height
async function ev(f, a, t = 120e3) {
  const r = await fetch(`${EAR}/eval?d=mac&t=${t}`, { method: 'POST', body: `return await (${f})(${a === undefined ? '' : JSON.stringify(a)})` }), j = await r.json();
  if (!j.ok) throw new Error(j.e);
  return j.v;
}
const till = async (f, a, t = 60e3) => { for (const end = Date.now() + t; Date.now() < end; await nap(250)) if (await ev(f, a).catch(() => false)) return true; console.log('  (waited in vain)', String(f).slice(0, 80)); return false; };
const see = (sel, t) => till('(s) => !!document.querySelector(s)', sel, t);
const act = (name, ds = {}) => ev(async ([name, ds]) => { const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ds); await actions[name](el); return 1; }, [name, ds]);
const settled = async (t = 60e3) => { await till(() => !document.querySelector('[aria-busy="true"], .sk'), undefined, t); await till(() => [...document.images].every((i) => i.complete || /^https:/.test(i.src)), undefined, 20e3); await nap(900); };
const home = async () => {
  await ev(async () => { const { S } = await import('/js/state.js'); S.dialog = null; S.menu = null; localStorage.setItem('khizana.keepBack', JSON.stringify('close')); return 1; });
  await act('home').catch(() => {}); await nap(300);
  await ev(async () => { localStorage.removeItem('khizana.keepBack'); const { S } = await import('/js/state.js'); const W = await import('/js/windows.js'); S.winNote = null; document.querySelector('.toast.winnote')?.remove(); scrollTo(0, 0); return W.W.list.length; });
  await nap(1500);
};
const show = (id, part, idx, side = true) => ev(async ([id, part, idx, side]) => { const { S } = await import('/js/state.js'); const { api } = await import('/js/api.js'); const { openBook } = await import('/js/reader.js'); S.scroll = false; S.sideHidden = !side; const at = await api('net_online_open', { book: id, part }); await openBook(at.id, part, idx); return 1; }, [id, part, idx, side]);
const tools = async () => { await home(); await act('soon', { v: 'tools' }); await nap(1200); };
const P = {
  home: async () => { await home(); await settled(); },
  search: async () => {
    await home();
    await ev(async () => { const { searchAll } = await import('/js/results.js'); await searchAll('حجية خبر الواحد'); return 1; }); await nap(5000);
    const v = await ev(() => [...document.querySelectorAll('[data-act="restab"]')].find((b) => b.textContent.includes('كل الكتب'))?.dataset.v || '');
    if (v) await act('restab', { v }); await settled(); await nap(4000);
  },
  read: async () => { await home(); await show('194', 0, 6); await settled(); await nap(3500); },
  chosen: async () => {
    await P.read();
    const at = await ev(() => {
      const w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT), at = []; let n, all = '';
      while ((n = w.nextNode())) for (let i = 0; i < n.data.length; i++) { if (n.data[i] === '\u0640' || (/\s/.test(n.data[i]) && all.endsWith(' '))) continue; all += /\s/.test(n.data[i]) ? ' ' : n.data[i]; at.push([n, i]); }
      const i = all.indexOf('موضوع كل علم'), j = all.indexOf('الذاتية', i) + 6; if (i < 0) return null;
      const c = ([n, i]) => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect(); }, a = c(at[i]), z = c(at[j]);
      return [a.right - 1, a.y + a.height / 2, z.left + 1, z.y + z.height / 2];
    });
    console.log('  words at', JSON.stringify(at)); if (!at) return;
    const [, x, y] = win(); sh(HAND, 'drag', Math.round(x + at[0]), Math.round(y + at[1]), Math.round(x + at[2]), Math.round(y + at[3]), 700); await nap(1500);
  },
  kifaya: async () => {
    await tools(); await ev(() => { for (const k of Object.keys(localStorage)) if (/^khizana\.(shr|shuruh)/i.test(k)) localStorage.removeItem(k); return 1; });
    await act('shuruh', { v: '194' }); await see('.shr-use, .shr-pk', 15e3);
    if (await ev(() => !!document.querySelector('.shr-use'))) await act('shruse', { v: 'online' });
    await see('.shr-pk', 15e3);
    const books = await ev(() => [...document.querySelectorAll('.shr-pk[data-lib]')].map((b) => [b.dataset.lib, b.querySelector('b')?.textContent || '', b.getAttribute('aria-checked')]));
    for (const w of ['نهاية النهاية', 'مصباح الأصول', 'محاضرات في أصول الفقه']) { const b = books.find(([, n, on]) => n.includes(w) && on !== 'true'); if (b) { await act('shrtoggle', { lib: b[0] }); await nap(150); } }
    await act('shrpickgo'); await settled();
    const idx = await ev(async () => { const { S } = await import('/js/state.js'); return S.shr.info.matn.labels.indexOf('23'); });
    await act('shrtoc', { v: String(idx) }); await see('.shr-lk', 60e3); await settled(); await nap(2500);
    const at = await ev(async () => { const l = [...document.querySelectorAll('.shr-lk')], e = l.find((e) => /غاية ما يمكن/.test(e.textContent.replace(/\u0640/g, ''))) || l[0]; e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 700)); const r = [...e.getClientRects()].sort((a, b) => b.width - a.width)[0]; return [r.x + r.width / 2, r.y + r.height / 2]; });
    const [, x, y] = win(); sh(HAND, 'click', Math.round(x + at[0]), Math.round(y + at[1])); await see('.shr-panel .shr-card', 60e3); await settled(); await nap(1500);
  },
  mushaf: async () => { await home(); await show('3442', 0, 2, false); await see('.mushaf .mtext .mw', 90e3); await settled(); await nap(3500); },
  qiraat: async () => {
    await home(); await ev(() => { for (const k of ['qtSeen', 'qtRiw', 'qtTaf', 'qtPage']) localStorage.removeItem(`khizana.${k}`); return 1; });
    await act('qtool'); await see('.qt-bk', 60e3); await act('qtpickgo'); await settled();
    await act('qtgo', { s: '1', a: '1' }); await see('.mushaf .mtext .mw', 90e3); await settled(); await nap(3000);
    await act('qtverse', { v: '3' }); await see('.qt-head', 60e3); await see('.qt-tf .shr-card', 90e3); await settled(); await nap(2500);
  },
  lexicon: async () => { await home(); await act('lexicon'); await nap(600); await act('lexword', { w: 'علم' }); await settled(); await nap(4000); },
  adiya: async () => { await tools(); await act('adiya'); await settled(); await nap(3000); },
  press: async () => { await tools(); await act('press'); await settled(); await nap(2500); },
};
// (every notice read: no number on the bell)
await ev(async () => { const { openNews } = await import('/js/news.js'); openNews(); return 1; }); await nap(1500);
// (the words «الإصدار التجريبي» and the places «قريباً» are Ali's to keep or take away in the store's version: not in its pictures)
await ev((css) => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); return 1; }, process.env.HIDE || '.none{}');
for (const k of (pages || Object.keys(P).join(',')).split(',')) {
  const t0 = Date.now();
  try { await P[k](); } catch (e) { console.log(k, 'FAILED', String(e.message).slice(0, 500)); }
  const [id, x, y, w, h] = win();
  if (k !== 'chosen') sh(HAND, 'move', x + w / 2, y + h + 20); await nap(500);
  const outside = await ev(() => [...document.images].filter((i) => i.getBoundingClientRect().width && i.naturalWidth && /^https?:/.test(i.currentSrc) && !/^https?:\/\/(127\.0\.0\.1|tauri\.localhost|localhost)/.test(i.currentSrc)).map((i) => i.currentSrc.slice(0, 100)));
  sh('screencapture', '-x', '-o', `-l${id}`, '-t', 'png', `${out}/${k}.png`);
  console.log('-', k, `${Math.round((Date.now() - t0) / 1000)} s`, sh('sips', '-g', 'pixelWidth', '-g', 'pixelHeight', `${out}/${k}.png`).replace(/\s+/g, ' ').slice(-40), [x, y, w, h].join(','), 'pictures from outside:', outside.length, outside[0] || '');
}
