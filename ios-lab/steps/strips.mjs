// PLAT-5: the strips over the page (behind the clock) and under it have the page's own colours: each screen's picture, its rows on both sides of the
// page's two edges, dot by dot; and a sheet coming and going, filmed: they darken and clear with the page.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

/** The dots of a picture's rows (8 bits, no interlace: what `simctl io screenshot` writes). */
function rows(png, want) {
  let at = 8, w = 0, h = 0, n = 0, by = 1; const parts = [];
  while (at < png.length) { const long = png.readUInt32BE(at), kind = png.toString('latin1', at + 4, at + 8), body = png.subarray(at + 8, at + 8 + long); if (kind === 'IHDR') { w = body.readUInt32BE(0); h = body.readUInt32BE(4); by = body[8] / 8; n = { 2: 3, 6: 4 }[body[9]] * by; } if (kind === 'IDAT') parts.push(body); at += 12 + long; }
  const raw = zlib.inflateSync(Buffer.concat(parts)), line = w * n, out = {}; let was = Buffer.alloc(line);
  for (let y = 0; y < h; y++) {
    const how = raw[y * (line + 1)], now = raw.subarray(y * (line + 1) + 1, (y + 1) * (line + 1));
    if (how) for (let i = 0; i < line; i++) { const a = i >= n ? now[i - n] : 0, b = was[i]; if (how === 1) now[i] += a; else if (how === 2) now[i] += b; else if (how === 3) now[i] += (a + b) >> 1; else { const c = i >= n ? was[i - n] : 0, p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); now[i] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } }
    if (want(h).includes(y)) out[y] = now; was = now;
  }
  return { w, h, get: (y, x) => [0, 1, 2].map((k) => out[y][Math.min(w - 1, Math.round(x)) * n + k * by]) };
}
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
/** Along an edge: where the strip and the page beside it are of two colours: [from %, to %, the strip's, the page's]. */
async function look(d, name) {
  await nap(900); await d.shot(name); const r = await d.place(), f = `/tmp/strip-${d.kind}.png`; execFileSync('xcrun', ['simctl', 'io', d.udid, 'screenshot', '--type=png', f], { stdio: 'ignore' });
  const png = fs.readFileSync(f), [pw, ph] = [png.readUInt32BE(16), png.readUInt32BE(20)], wide = r.width > r.height; if (wide !== pw > ph) return `the picture lies otherwise (${pw}×${ph})`;
  const [sw, sh] = await d.js('return [screen.width, screen.height]'), dot = pw / (wide ? Math.max(sw, sh) : Math.min(sw, sh)), top = Math.round(r.y * dot), foot = Math.round((r.y + r.height) * dot);
  const ys = [top - 3, top + 2, foot + 3, foot - 3].map((y) => Math.max(0, Math.min(ph - 1, y))), p = rows(png, () => ys), said = {};
  for (const [edge, a, b] of [['top', ys[0], ys[1]], ['foot', ys[2], ys[3]]]) {
    const off = []; for (let i = 0; i < 100; i++) { const x = (r.x + r.width * (i + 0.5) / 100) * dot, s = p.get(a, x), q = p.get(b, x); if (s.some((v, k) => Math.abs(v - q[k]) > 4)) { const l = off.at(-1); if (l && l[1] === i && l[2] === hex(s) && l[3] === hex(q)) l[1] = i + 1; else off.push([i, i + 1, hex(s), hex(q)]); } }
    said[edge] = off.length > 14 ? `${off.length} places, ${off.filter((o) => o[2] === off[0][2]).length} beside ${off[0][2]}` : off;
  }
  return said;
}
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1800); await move(); await nap(1500); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 60e3); });
  execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(f.replace('.mp4', '-small.mp4')).size;
};
export default (d) => {
  const go = (code) => d.js(`const { S, live, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const act = (n, x = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, x); return actions[n](b); }, nap = (ms) => new Promise((f) => setTimeout(f, ms)); ${code}; return 1`, 40e3);
  const at = (name, code, ms = 0) => [name, async () => { await go(code); await nap(ms); return look(d, name.replace(/[^\p{L}\d]+/gu, '-')); }];
  return [
    ['Khizana', async () => { await d.open(); await d.place(); await past(d); return go('S.dialog = null; S.menu = null; S.drawer = false; home({ ask: false })'); }],
    at('the home page', 'home({ ask: false })'), at('the side menu', `if (document.body.matches('.phone')) act('drawer')`), at('«الكتب»', `(await import('/js/pieces.js')).setDrawer(false); act('klib')`, 2500),
    at('a cover full screen', `document.querySelector('.kcv')?.click()`, 1500), at('and gone', `(await import('/js/bigcover.js')).bigCoverClose()`),
    at('«كتبي»', `act('mybooks')`), at('«إعادة الضبط»', `act('settings'); await nap(500); act('resetdlg')`), at('gone', 'S.dialog = null; render()'),
    ['a book', async () => { await go(`act('mybooks')`); await nap(900); await d.tapOn('main [data-act=open]'); await nap(3000); return look(d, 'book'); }],
    at('«Aa»', `S.menu = 'raa'; render()`), at('«عن الكتاب»', `S.menu = null; act('aboutbook')`), ['a sheet comes and goes, filmed', async () => { await go('S.dialog = null; render()'); await nap(900); return film(d, 'sheet', async () => { await go(`act('aboutbook')`); await nap(1300); await go('S.dialog = null; render()'); await nap(1300); }); }],
    at('on paper of another colour', `S.paper = 'book'; render()`), at('at night', `S.night = true; render()`), at('at night, a window over it', `act('aboutbook')`), at('at night, «الكتب»', `S.dialog = null; act('klib')`, 1500), at('at night, a cover', `document.querySelector('.kcv')?.click()`, 1200),
    at('a prayer at night', `(await import('/js/bigcover.js')).bigCoverClose(); (await import('/js/adiya.js')).openAdiyaText('m126.4')`, 2500), at('a prayer', `S.night = false; S.paper = 'white'; render()`),
    at('home again', 'home({ ask: false })'),
  ];
};
