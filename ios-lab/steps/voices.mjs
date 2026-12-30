// RDR-39: the متن's words among the شرح's, bold and red, in the print's lines on this system: no line goes past its page nor ends short of it, a
// footnote's mark opens the حاشية typed in the page, and «كلام الماتن» in «Aa» takes the red away and brings it back.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { ALL } from './lines.mjs';

// (books of app/ui/voices.json, read online: round brackets with a حاشية in the text, round brackets alone, «…», two more)
const BOOKS = [[10764, 2, 60], [1200, 0, 80], [1201, 0, 70], [1108, 0, 60], [550, 0, 50]];
const well = (r) => { if (!r.lines || r.past || r.short > r.full * 0.02) throw new Error(JSON.stringify(r)); return r; };
const SEEN = `const m = document.querySelector('[data-keep=main]'), vm = [...m.querySelectorAll('.vm')], c = vm[0] && getComputedStyle(vm[0]); return { matn: vm.length, colour: c?.color, weight: c?.fontWeight, notes: m.querySelectorAll('p.vn').length, words: vm.slice(0, 3).map((e) => e.innerText).join(' ').slice(0, 60) }`;
const look = (o) => `const { S } = await import('/js/state.js'); Object.assign(S, ${JSON.stringify(o)}); (await import('/js/app.js')).render(); await new Promise((f) => setTimeout(f, 700)); return 1`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.allow(3e3); await d.place(); await past(d); return 1; }],
  ...BOOKS.map(([b, part, i]) => [`book ${b}`, async () => {
    await d.js(`const { openBook } = await import('/js/reader.js'), { S } = await import('/js/state.js'); S.look = 'print'; S.night = false; S.scroll = true; await openBook(${1e9 + b}, ${part}, ${i}, null, { fresh: true }); return 1`, 60e3);
    await d.until(`return document.querySelector('[data-keep=main]')?.innerText.trim().length > 200`, 40e3); await d.until(`return !!document.querySelector('[data-keep=main] .vm')`, 8e3).catch(() => {}); await nap(1500);
    const s = await d.js(SEEN), l = await d.js(ALL); await d.shot(`${b}`); const v = JSON.stringify({ ...s, ...l }); if (!s.matn) throw new Error(`nothing is told apart: ${v}`); well(l); return v; }]),
  ['at night', async () => { await d.js(look({ night: true })); const s = await d.js(SEEN); await d.shot('night'); await d.js(look({ night: false })); return s; }],
  ['«رواية» and «رقمي»', async () => { const out = []; for (const v of ['novel', 'old']) { await d.js(look({ look: v })); await nap(700); const s = await d.js(SEEN); await d.shot(v); out.push([v, s, await d.js(`const m = document.querySelector('[data-keep=main]'); return m.scrollWidth - m.clientWidth`)]); if (!s.matn || out.at(-1)[2] > 0) throw new Error(JSON.stringify(out)); } await d.js(look({ look: 'print' })); return out; }],
  ['a mark opens its note', async () => {
    await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(${1e9 + BOOKS[0][0]}, 2, 60, null, { fresh: true }); return 1`, 60e3); await d.until(`return !!document.querySelector('[data-keep=main] .fnref')`, 20e3); await nap(1500);
    await d.tapOn('[data-keep=main] .fnref'); await nap(700); const t = await d.js(`return document.querySelector('.fnpop')?.innerText.slice(0, 80) || ''`); await d.shot('note'); await d.js(`(await import('/js/reader.js')).closeFootnote(); return 1`); if (!t) throw new Error('no note opens'); return t; }],
  ['«كلام الماتن» in «Aa»', async () => {
    const W = await d.js('return [innerWidth, innerHeight]');
    if (!(await d.where('[data-act=menu]', 'الخط', 900).catch(() => null))) { await d.tap(W[0] / 2, W[1] * 0.6); await nap(800); }
    await d.tapOn('[data-act=menu]', 'الخط'); await nap(800); await d.shot('aa'); const out = [];
    for (const v of ['text', 'off', 'red']) { await d.tapOn(`[data-act=voices][data-v=${v}]`); await nap(800); out.push([v, await d.js(SEEN)]); }
    await d.tap(W[0] / 2, 130); await nap(700); const [a, b, c] = out.map((x) => x[1]); if (!a.matn || b.matn || !c.matn || a.colour === c.colour) throw new Error(JSON.stringify(out)); return out; }],
];
