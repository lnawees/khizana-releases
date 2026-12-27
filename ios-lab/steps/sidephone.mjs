// An iPhone held on its side (PLAT-17): its notch at one edge, 390 pt of height, 165 of them over its keyboard. Every main screen, a picture of each, and
// what stands under the notch or off the screen.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); await actions[${JSON.stringify(name)}](el); return 1`);
const SAY = `const off = []; for (const e of document.querySelectorAll('button, a, input, textarea, h1, h2, h3, p, b')) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2 && r.top >= 0 && r.top < innerHeight && (r.left < -1 || r.right > innerWidth + 1) && !e.closest('.hrow, .drawer, nav, .main, [style*=overflow], .tabs') && getComputedStyle(e).visibility !== 'hidden') off.push((e.innerText || e.className).slice(0, 24) + ' ' + Math.round(r.left) + '…' + Math.round(r.right)); }
  const f = document.activeElement?.matches?.('input, textarea') ? document.activeElement : null, b = f?.getBoundingClientRect(), t = f && document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
  return { size: [innerWidth, innerHeight], look: document.body.className.replace(/touchsel|paper-\\S+/g, '').trim(), wide: document.documentElement.scrollWidth - innerWidth, off: off.slice(0, 6), ...(f ? { box: [Math.round(b.top), Math.round(b.bottom), t === f || f.contains(t)] } : null) };`;
export default (d) => {
  const say = async (name) => { await d.shot(name); return d.js(SAY); };
  const home = async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); };
  return [
    ['on its side', async () => { await d.open(); await past(d); const w = await d.turn('LANDSCAPE'); await nap(1500); return [w, await say('side-home')]; }],
    ['the side menu', async () => { await d.tapOn('[data-act=drawer]'); await nap(900); const r = await say('side-menu'); await act(d, 'closedrawer').catch(() => d.js(`const { S } = await import('/js/state.js'); S.drawer = false; (await import('/js/app.js')).render(); return 1`)); await nap(600); return r; }],
    ['«الكتب»', async () => { await act(d, 'klib'); await nap(2500); return say('side-klib'); }],
    ['«كتبي»', async () => { await act(d, 'mybooks'); await nap(1500); return say('side-mine'); }],
    ['a book', async () => { await d.tapOn('main [data-act=open]'); await nap(2500); return say('side-book'); }],
    ['its page alone', async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.tap(W[0] / 2, W[1] / 2); await nap(1200); return say('side-book-tap'); }],
    ['a throw in it', async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.draw([[W[0] / 2, W[1] * 0.75], [W[0] / 2 + 4, W[1] * 0.25, 120]]); await nap(1800); return say('side-book-thrown'); }],
    ['«Aa»', async () => { await d.tapOn('[data-menu=raa]').catch(async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.tap(W[0] / 2, W[1] / 2); await nap(900); await d.tapOn('[data-menu=raa]'); }); await nap(900); const r = await say('side-aa'); await d.js(`const { S } = await import('/js/state.js'); S.menu = null; (await import('/js/app.js')).render(); return 1`); await nap(500); return r; }],
    ['a page to go to', async () => { await act(d, 'gotodlg'); await nap(700); await d.tapOn('.dialog input'); await nap(1800); const r = await say('side-goto'); await act(d, 'closedialog'); await nap(900); return r; }],
    ['words looked for', async () => { await home(); await d.tapOn('[data-search=all]'); await nap(1500); const b = await say('side-search'); await d.type('الصلاة\n'); await nap(5000); return [b, await say('side-results')]; }],
    ['the windows', async () => { await home(); await d.tapOn('.ab-wins'); await nap(1200); const r = await say('side-windows'); await d.js(`const { S } = await import('/js/state.js'); S.menu = null; (await import('/js/app.js')).render(); return 1`); await nap(500); return r; }],
    ['the tools', async () => { await act(d, 'soon', { v: 'tools' }); await nap(1500); return say('side-tools'); }],
    ['the prayers', async () => { await d.js(`(await import('/js/adiya.js')).openAdiyaText('m126.4'); return 1`); await nap(2500); return say('side-prayer'); }],
    ['the settings', async () => { await act(d, 'settings'); await nap(1200); return say('side-settings'); }],
    ['upright again', async () => { await home(); const w = await d.turn('PORTRAIT'); await nap(1200); return [w, await say('side-upright')]; }],
  ];
};
