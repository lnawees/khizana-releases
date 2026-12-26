// A bar held at a sheet's foot: does a hair of the text behind it show there?  The last rows of the screen, by ways of closing it.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';

const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); Promise.resolve(actions[${JSON.stringify(name)}](el)).catch((e) => console.log('act', String(e))); return 1`);
const wait = (d, css, ms = 90e3) => d.until(`return !!document.querySelector(${JSON.stringify(css)})`, ms);
const WAYS = {
  asis: '',
  none: '.in-sheet .shr-nav { box-shadow: none !important; }',
  red: '.in-sheet .shr-nav { box-shadow: 0 1px 0 red !important; }',
  red3: '.in-sheet .shr-nav { box-shadow: 0 3px 0 red !important; }',
  whole: '.dialog.shrdlg { height: round(down, 86vh, 1px) !important; max-height: none !important; }',
  final: '.dialog.shrdlg { height: round(down, 86vh, 1px) !important; max-height: none !important; } .qt-fl { margin: 0; padding: 0; list-style: none; counter-reset: way; } .qt-fl li { display: flex; align-items: baseline; padding: 2px 0; counter-increment: way; } .qt-fl li::before { content: counter(way, arabic-indic) "."; flex: none; box-sizing: border-box; width: 26px; padding-inline-end: 8px; text-align: end; color: var(--muted); font-size: 13.5px; } .qt-fi { flex: 1 1 0; min-width: 0; display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 14px; }',
  wholenone: '.dialog.shrdlg { height: round(down, 86vh, 1px) !important; max-height: none !important; } .in-sheet .shr-nav { box-shadow: none !important; }',
};
export default (d) => {
  const rows = (name) => {
    const f = path.join(d.out, `foot-${name}.png`), h = d.kind === 'pad' ? 90 : 160;
    d.sim('io', '$', 'screenshot', '--type=png', f);
    const [H, W] = ['pixelHeight', 'pixelWidth'].map((k) => +execFileSync('sips', ['-g', k, f], { encoding: 'utf8' }).match(/: (\d+)/)[1]);
    execFileSync('sips', ['-c', String(h), String(W), '--cropOffset', String(H - h - (d.kind === 'pad' ? 0 : 50)), '0', f], { stdio: 'ignore' });
    return `${W}x${H}`;
  };
  const way = (name) => async () => {
    await d.js(`document.getElementById('footway')?.remove(); const s = document.createElement('style'); s.id = 'footway'; s.textContent = ${JSON.stringify(WAYS[name])}; document.head.append(s); return 1`);
    await nap(700);
    const at = await d.js(`const D = document.querySelector('.dialog.shrdlg'), n = D.querySelector('.shr-nav'), a = D.getBoundingClientRect(), b = n.getBoundingClientRect(); return [innerHeight, a.top, a.bottom, b.top, b.bottom, D.scrollTop, D.scrollHeight - D.clientHeight, getComputedStyle(n).boxShadow, getComputedStyle(D).transform]`);
    return [rows(name), at];
  };
  return [
    ['القراءات', async () => {
      if (await d.js(`return !!document.querySelector('.dialog.shrdlg .shr-nav')`)) return 'there already';
      await act(d, 'home'); await nap(1500); await act(d, 'qtool'); await nap(2500);
      if (await d.js(`return !!document.querySelector('.qt-bk')`)) { await act(d, 'qtpickgo'); await nap(2500); }
      await act(d, 'qtgo', { s: '1', a: '1' }); await wait(d, '.mushaf .mtext .mw'); await nap(3000);
      await act(d, 'qtverse', { v: '3' }); await wait(d, '.qt-head', 60e3); await nap(5000); return 'opened';
    }],
    ...(process.env.PICTURE ? [] : Object.keys(WAYS)).map((k) => [k, way(k)]),
    ['a little further', async () => { await d.js(`document.getElementById('footway')?.remove(); document.querySelector('.dialog.shrdlg').scrollTop = 57; return 1`); await nap(800); return [rows('further'), await d.js(`return document.querySelector('.dialog.shrdlg').scrollTop`)]; }],
    ['the picture', async () => { if (!process.env.PICTURE) return 'not now'; await way('final')(); await d.js(`document.querySelector('.dialog.shrdlg').scrollTop = 0; return 1`); await nap(1500); d.sim('io', '$', 'screenshot', '--type=png', path.join(d.out, `store-${d.kind}-qiraat.png`)); return 1; }],
    ['and with whole sizes', async () => { await way('whole')(); await d.js(`document.querySelector('.dialog.shrdlg').scrollTop = 57; return 1`); await nap(800); return rows('further-whole'); }],
  ];
};
