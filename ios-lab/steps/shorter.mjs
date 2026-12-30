// «رجوع» to a list that got much shorter meanwhile (books taken out from another window, a filter): the place it is put back to is past its end. Where does the page stand then,
// for the page itself (scrollY) and on the glass (the shot)? (z28 a-005: scrollY said 1500 on a page of one screen, once of two.)
import { nap } from '../tools/drive.mjs';
import { BOOKS } from './longs.mjs';
import { past, toHome } from './look.mjs';
const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const SAYS = `const h = document.querySelector('header.top')?.getBoundingClientRect(), e = document.elementFromPoint(innerWidth / 2, 300); return { y: scrollY, room: document.scrollingElement.scrollHeight - innerHeight, books: S.books.length, vv: [visualViewport.pageTop, visualViewport.offsetTop], head: h && Math.round(h.top), at300: (e?.closest('[data-row], [data-kv], main') || e)?.textContent.trim().slice(0, 40), rows: document.querySelectorAll('main [data-row]').length };`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...[1, 2, 3, 4, 5, 6].map((i) => [`come back to a list that got short, ${i}`, async () => {
    await d.js(`${P} window.kzReal ||= S.books; S.books = window.kzReal; { const real = S.books; ${BOOKS} S.books = [...S.books.slice(0, 160), ...real]; } S.libView = 'covers'; act('mybooks'); await nap(1200); scrollTo(0, 1500); await nap(900); await act('sources'); await nap(1200); return 1`);
    const w = await d.js(`${P} const l = window.kzL = []; const on = () => l.push([Math.round(performance.now() - window.kzT), scrollY, document.scrollingElement.scrollHeight - innerHeight]); window.kzT = performance.now(); addEventListener('scroll', on, { capture: true }); document.querySelector('[data-act="back"]').click(); on(); for (let i = 0; i < 90; i++) { await new Promise((f) => requestAnimationFrame(f)); const was = l.at(-1); if (was[1] !== scrollY || was[2] !== document.scrollingElement.scrollHeight - innerHeight) on(); } removeEventListener('scroll', on, { capture: true }); return l;`);
    await nap(800); const s = await d.js(`${P} ${SAYS}`); await d.shot(`shorter-${i}`); await nap(1500); const t = await d.js(`${P} ${SAYS}`);
    if (s.y > s.room + 1 || t.y > t.room + 1) throw new Error(`past its end: ${JSON.stringify([w, s, t])}`);
    return JSON.stringify([w, s, t]);
  }]),
  ['as it was', async () => { await d.js(`${P} if (window.kzReal) S.books = window.kzReal; return 1`); await toHome(d); return 'home'; }],
];
