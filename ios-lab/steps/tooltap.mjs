// Every cover of «الأدوات العلمية» under a finger, on its side and upright: does the first tap open it? (WebKit gives no click for a touch that
// made something to press appear: the «hover first» of iPhones and iPads.)
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, live } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const LIST = `return [...document.querySelectorAll('.tcover[data-act]')].map((e) => { const r = e.getBoundingClientRect(); return { t: e.getAttribute('aria-label'), x: r.x + r.width / 2, y: r.y + r.height / 2, on: r.top > 60 && r.bottom < innerHeight }; })`;
const walk = async (d, bad) => {
  const out = [];
  await d.js(`${P} await act('soon', { v: 'tools' }); await nap(700); scrollTo(0, 0); return S.view`); const n = (await d.js(LIST)).length;
  for (let i = 0; i < n; i++) {
    await d.js(`${P} if (S.view !== 'soon') { await act('soon', { v: 'tools' }); await nap(700); } document.querySelectorAll('.tcover[data-act]')[${i}].scrollIntoView({ block: 'center' }); await nap(500); window.__clicks = 0; if (!window.__tt) { window.__tt = 1; addEventListener('click', () => { window.__clicks++; }, true); } return 1`);
    const c = (await d.js(LIST))[i]; await d.tap(c.x, c.y); await nap(1100);
    const s = await d.js(`const { S } = await import('/js/state.js'); return { clicks: window.__clicks, view: S.view, told: !!document.querySelector('.tinfo.on') }`);
    out.push(`${c.t}: ${s.clicks ? s.view : 'LOST'}`); if (!s.clicks || s.view === 'soon') bad.push(`${c.t} (${s.clicks} clicks, ${s.view}, ${s.told ? 'told under the shelf' : 'nothing told'})`);
  }
  return out;
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['the tools, upright', async () => { const bad = [], o = await walk(d, bad); console.log('     ' + o.join(' | ')); if (bad.length) throw new Error(bad.join(' | ')); return { all: o.length }; }],
  ['the tools, on its side', async () => { await d.turn('LANDSCAPE'); await nap(1600); await d.place(); const bad = [], o = await walk(d, bad); console.log('     ' + o.join(' | ')); if (bad.length) throw new Error(bad.join(' | ')); return { all: o.length, size: await d.js('return [innerWidth, innerHeight, document.body.className]') }; }],
  ['the home page\'s tools, on its side', async () => {
    const bad = []; await d.js(`${P} await act('home'); await nap(900); return 1`); const n = await d.js(`return document.querySelectorAll('.hm-tool').length`);
    for (let i = 0; i < n; i++) {
      await d.js(`${P} await act('home'); await nap(700); return 1`); const c = await d.js(`const e = document.querySelectorAll('.hm-tool')[${i}]; e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 500)); window.__clicks = 0; if (!window.__tt) { window.__tt = 1; addEventListener('click', () => { window.__clicks++; }, true); } const r = e.getBoundingClientRect(); return { t: e.getAttribute('aria-label'), x: r.x + r.width / 2, y: r.y + r.height / 2 }`);
      await d.tap(c.x, c.y); await nap(1100); const s = await d.js(`const { S } = await import('/js/state.js'); return { clicks: window.__clicks, view: S.view }`); if (!s.clicks || s.view === 'library') bad.push(`${c.t} (${s.clicks} clicks, ${s.view})`);
    }
    await d.turn('PORTRAIT'); await nap(1200); if (bad.length) throw new Error(bad.join(' | ')); return { all: n };
  }],
];
