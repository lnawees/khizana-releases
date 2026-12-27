// SET-4: the whole program's letters at «أكبر», chosen as a reader does: every main screen, a picture of each; nothing wider than the screen, no button whose
// words run over its frame, nothing of a window past its side. The last step puts the letters back.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { ALL } from './lines.mjs';

const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); await actions[${JSON.stringify(name)}](el); return 1`);
const SAY = `const W = innerWidth, off = [], over = [], cut = [], see = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < W && s.visibility !== 'hidden'; };
  const words = (e) => { const g = document.createRange(), a = []; const w = document.createTreeWalker(e, 4); for (let n; (n = w.nextNode());) if (n.textContent.trim() && see(n.parentElement)) { g.selectNodeContents(n); a.push(...[...g.getClientRects()].filter((c) => c.width > 1)); } return a; };
  for (const b of document.querySelectorAll('button, .btn, [role=button]')) { if (!see(b) || b.closest('.book, .hrow') || [b, ...b.querySelectorAll('*')].some((x) => getComputedStyle(x).overflowX !== 'visible')) continue; const r = b.getBoundingClientRect(); for (const c of words(b)) if (c.left < r.left - 2 || c.right > r.right + 2) { over.push((b.innerText || b.className).slice(0, 24).replace(/\\s+/g, ' ') + ' ' + Math.round(r.left - c.left) + ' ' + Math.round(c.right - r.right)); break; } }
  const dlg = [...document.querySelectorAll('.overlay .dialog, .sheet, .drawer.on')].filter(see).at(-1);
  if (dlg) { const q = dlg.getBoundingClientRect(); for (const e of dlg.querySelectorAll('button, input, h2, h3, p, b, svg')) { if (!see(e) || e.closest('.hrow')) continue; const r = e.getBoundingClientRect(); if (r.left < q.left - 1 || r.right > q.right + 1) cut.push((e.innerText || e.className?.baseVal || e.className || e.tagName).slice(0, 24) + ' ' + Math.round(q.left - r.left) + ' ' + Math.round(r.right - q.right)); } }
  return { size: [W, innerHeight], letters: getComputedStyle(document.documentElement).getPropertyValue('--uis').trim(), wide: document.documentElement.scrollWidth - W, over: over.slice(0, 5), cut: cut.slice(0, 5) };`;
export default (d) => {
  const say = async (name) => { await d.shot(`big-${name}`); const r = await d.js(SAY); if (r.wide > 1 || r.over.length || r.cut.length) throw new Error(JSON.stringify(r)); return r; };
  const shut = async () => { await d.js(`const { S } = await import('/js/state.js'); S.menu = null; S.dialog = null; S.drawer = false; (await import('/js/app.js')).render(); return 1`); await nap(700); };
  const home = async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); };
  return [
    ['«أكبر» in the settings', async () => { await d.open(); await d.place(); await past(d); await act(d, 'settings'); await nap(1200); await d.tapOn('[data-act=uiscale][data-v="1.25"]'); await nap(1500); return say('settings'); }],
    ['the home page', async () => { await home(); return say('home'); }],
    ['the side menu', async () => { if (!(await d.js(`return !!document.querySelector('.ab-pill [data-act=drawer], [data-act=drawer]')?.getClientRects().length`))) return 'none here'; await d.tapOn('[data-act=drawer]'); await nap(900); const r = await say('menu'); await shut(); return r; }],
    ['«الكتب» as covers', async () => { await act(d, 'klib'); await nap(2500); return say('klib'); }],
    ['further down', async () => { await d.js('scrollTo(0, 1500); return 1'); await nap(1500); return say('klib-down'); }],
    ['a book’s window', async () => { await d.js('scrollTo(0, 0); return 1'); await nap(600); await d.tapOn('.ktile:not(.kset) .kcv'); await nap(2500); const r = await say('book-window'); await shut(); return r; }],
    ['«كتبي»', async () => { await act(d, 'mybooks'); await nap(1500); return say('mine'); }],
    ['a book', async () => { await d.tapOn('main [data-act=open]'); await nap(2500); return say('book'); }],
    ['«Aa»', async () => { await d.tapOn('[data-menu=raa]').catch(async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.tap(W[0] / 2, W[1] / 2); await nap(900); await d.tapOn('[data-menu=raa]'); }); await nap(900); const r = await say('aa'); await shut(); return r; }],
    ['«عن الكتاب»', async () => { await act(d, 'about').catch(() => 0); await nap(1200); const r = await say('about'); await shut(); return r; }],
    ['words looked for', async () => { await home(); await d.tapOn('[data-search=all]'); await nap(1200); await d.type('الصلاة\n'); await nap(5000); return say('results'); }],
    ['«ملاحظاتي»', async () => { await act(d, 'notes').catch(() => act(d, 'soon', { v: 'notes' })); await nap(1500); return say('notes'); }],
    ['the tools', async () => { await act(d, 'soon', { v: 'tools' }); await nap(1500); return say('tools'); }],
    ['the prayers', async () => { await d.js(`(await import('/js/adiya.js')).openAdiya(); return 1`).catch(() => act(d, 'adiya')); await nap(2500); return say('prayers'); }],
    ['a prayer', async () => { await d.js(`(await import('/js/adiya.js')).openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(1800); return say('prayer'); }],
    ['its lines', async () => { const r = await d.js(ALL); if (!r.lines || r.past || r.short > r.full * 0.02) throw new Error(JSON.stringify(r)); return r; }],
    ['the letters back', async () => { await act(d, 'settings'); await nap(1200); await d.tapOn('[data-act=uiscale][data-v="1"]'); await nap(1200); await home(); return say('back'); }],
  ];
};
