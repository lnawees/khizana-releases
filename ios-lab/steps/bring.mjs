// A book asked for by a link (khizana://book/<n>) that is not in the reader's books yet: its window, and what becomes of it from the moment
// «نزّل الكتاب» is touched until the book can be opened. BOOK=<n>
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const BOOK = process.env.BOOK || '10004';
const NOW = `const o = [...document.querySelectorAll('.overlay')].at(-1), r = (e) => { const b = e?.getBoundingClientRect(); return b ? [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)] : null; };
  const { S } = await import('/js/state.js'); return { n: document.querySelectorAll('.overlay').length, win: r(o?.firstElementChild), kind: S.dialog?.kind || null, get: r(o?.querySelector('[data-act=netaddall]')), acts: [...new Set([...(o?.querySelectorAll('[data-act]') || [])].filter((e) => e.getClientRects().length).map((e) => e.dataset.act))].join(' ').slice(0, 160), says: (o?.innerText || '').replace(/\\s+/g, ' ').slice(0, 160), notices: [...document.querySelectorAll('.toast')].map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 60)) }`;
/** What it is over a while, only where it changes. */
const watch = async (d, ms, until = () => false) => { const t = Date.now(), out = []; let last = ''; while (Date.now() - t < ms) { const s = await d.js(NOW), k = JSON.stringify(s); if (k !== last) { out.push([Date.now() - t, s]); last = k; } if (until(s)) break; await nap(120); } return out; };
const say = (l) => { for (const x of l) console.log(`     ${JSON.stringify(x)}`); };
export default (d) => [
  ['not here yet', async () => { await d.open(); await d.place(); await past(d); return d.js(`const { api } = await import('/js/api.js').catch(() => ({})); return [...document.querySelectorAll('.overlay')].length`); }],
  ['its window', async () => {
    if (d.local) await d.js(`const { openLink } = await import('/js/links.js').catch(() => ({})); location.hash = ''; return !!openLink`); else { d.sim('openurl', '$', `khizana://book/${BOOK}`); console.log(`     asked: ${await d.allow(3e3)}`); }
    const l = await watch(d, 6e3); say(l); await d.shot('window'); return l.length;
  }],
  ['«نزّل الكتاب»', async () => {
    const at = await d.tapOn('.overlay [data-act=netaddall]'); console.log(`     touched ${JSON.stringify([at.x, at.y])}`);
    const l = await watch(d, 90e3, (s) => / open |^open | open$/.test(` ${s.acts} `) && !/netstop|%|٪/.test(s.acts)); say(l); await d.shot('after'); return l.length;
  }],
  ['opened from there', async () => { await d.tapOn('.overlay [data-act=open]'); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3); await nap(900); await d.shot('open'); return 1; }],
];
