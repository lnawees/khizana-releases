// RDR-34: the same page drawn by a page of Khizana's read anew has the same lines (a prayer, a book).
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const LINES = (sel) => `return [...document.querySelectorAll('${sel}')].map((e) => [...e.querySelectorAll('.pl')].map((x) => x.innerText.replace(/\\s+/g, ' ').trim().slice(0, 26)))`;
function apart(a, b) { const out = []; a.forEach((p, i) => { const q = b[i] || []; const k = p.findIndex((x, j) => x !== q[j]); if (p.length !== q.length || k >= 0) out.push({ paragraph: i, lines: [p.length, q.length], from: k, a: p.slice(Math.max(0, k - 1), k + 2), b: q.slice(Math.max(0, k - 1), k + 2) }); }); return out; }
const PRAYER = `const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`;
let first = null;
export default (d) => [
  ['a prayer', async () => { await toBook(d).catch(() => {}); await d.js(PRAYER); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(2500); first = await d.js(LINES('.adprint .adp')); await d.shot('twice-1'); return [first.length, first.flat().length]; }],
  ['its page read anew', async () => { await d.home(); await nap(1500); const n = kill(); await nap(2000); d.front(); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); const at = [];
    for (const w of [0, 400, 2500]) { await nap(w); at.push(apart(first, await d.js(LINES('.adprint .adp')))); } await d.shot('twice-2'); if (!n) throw new Error('not ended'); if (at.at(-1).length) throw new Error(JSON.stringify(at.at(-1)).slice(0, 1500)); return at.map((x) => x.length); }],
  ['opened by hand after it', async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); await d.js(PRAYER); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(2500); const x = apart(first, await d.js(LINES('.adprint .adp'))); if (x.length) throw new Error(JSON.stringify(x).slice(0, 1500)); return 'the same'; }],
];
