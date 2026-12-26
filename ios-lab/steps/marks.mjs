// The numbers and dots an iPhone draws before a list's lines: do they stay as their sheet is scrolled?  (القراءات: «اختلاف القراء», then «عن الأداة»)
import { nap } from '../tools/drive.mjs';

const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); Promise.resolve(actions[${JSON.stringify(name)}](el)).catch((e) => console.log('act', String(e))); return 1`);
const wait = (d, css, ms = 90e3) => d.until(`return !!document.querySelector(${JSON.stringify(css)})`, ms);
const esc = (d) => d.js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true })); return 1`);
export default (d) => {
  const at = (y) => d.js(`document.querySelector('.dialog.shrdlg, .dialog.qtdlg').scrollTop = ${y}; return 1`);
  return [
    ['القراءات', async () => {
      await d.js(`document.getElementById('footway')?.remove(); return 1`); await esc(d); await nap(900);
      if (!await d.js(`return !!document.querySelector('.mushaf .mtext .mw')`)) { await act(d, 'home'); await nap(1500); await act(d, 'qtool'); await nap(2500); if (await d.js(`return !!document.querySelector('.qt-bk')`)) { await act(d, 'qtpickgo'); await nap(2500); } await act(d, 'qtgo', { s: '1', a: '1' }); await wait(d, '.mushaf .mtext .mw'); await nap(3000); }
      await act(d, 'qtverse', { v: '3' }); await wait(d, '.qt-head', 60e3); await nap(5000); await d.shot('fresh'); return d.js(`return [...document.querySelectorAll('.qt-fl')].map((x) => getComputedStyle(x).listStyleType + ' ' + x.children.length)`);
    }],
    ['put a little further', async () => { await at(57); await nap(900); await d.shot('further'); return 1; }],
    ['and back', async () => { await at(0); await nap(900); await d.shot('back'); return 1; }],
    ['by a finger, and back', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.7], [w / 2, h * 0.55, 500], [w / 2, h * 0.55, 200]]); await nap(1500); await d.shot('finger'); await d.draw([[w / 2, h * 0.5], [w / 2, h * 0.68, 500], [w / 2, h * 0.68, 200]]); await nap(1500); await d.shot('finger-back'); return 1; }],
    ['the next verse and back', async () => { await act(d, 'qtstep', { v: '1' }); await nap(2500); await act(d, 'qtstep', { v: '-1' }); await nap(3500); await d.shot('again'); return 1; }],
  ];
};
