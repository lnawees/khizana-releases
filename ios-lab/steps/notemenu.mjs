// A note under the system's own hands: «Bold» and «Underline» of its menu and of an iPad's keyboard, words pasted over chosen ones, undo, and
// lines begun by the return key of the English keyboard and of the Arabic one.
import { execFileSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const HTML = `return [...document.querySelectorAll('.ned > .nb')].map((b) => b.dataset.t + ':' + b.innerHTML + (b.getAttribute('style') || b.getAttribute('dir') ? ' {' + (b.getAttribute('style') || '') + ' ' + (b.getAttribute('dir') || '') + '}' : '') + ' ' + getComputedStyle(b).textAlign)`;
const KEY = 'element-6066-11e4-a52e-4f735466cecf';
const seek = async (d, pred) => (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: pred })).value.map((v) => v[KEY] || v.ELEMENT);
const what = async (d, id) => { const g = async (k) => (await d.ask('GET', `${d.s}/element/${id}/attribute/${k}`)).value; return { t: await g('type'), l: await g('label'), n: await g('name') }; };
/** The first thing of the system's own with one of these names, pressed by a finger. `under`: only what stands lower than that (the keyboard's: the
 *  note's own bar has «عريض» and «تسطير» too); `type`: of that kind alone. */
const sys = async (d, words, ms = 4000, { under = 0, type = '' } = {}) => {
  const w = words.map((x) => `"${x}"`).join(','), pred = `${type === 'any' ? '' : `type IN {${type ? `"${type}"` : '"XCUIElementTypeMenuItem","XCUIElementTypeButton","XCUIElementTypeKey"'}} AND `}(label IN {${w}} OR name IN {${w}}) AND visible == 1`;
  for (const end = Date.now() + ms; Date.now() < end; await nap(200)) for (const id of await seek(d, pred).catch(() => [])) {
    const r = (await d.ask('GET', `${d.s}/element/${id}/rect`)).value; if (r.y < under) continue; await poke(d, r.x + r.width / 2, r.y + r.height / 2);
    return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
  }
  return null;
};
/** A finger at a place of the screen (not of the page). */
const poke = (d, x, y) => d.fingers([{ type: 'pointerMove', duration: 0, origin: 'viewport', x, y }, { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 }, { type: 'pointerUp', button: 0 }]);
const NAMES = { Bold: ['Bold', 'غامق', 'أسود عريض', 'عريض'], Underline: ['Underline', 'تسطير', 'تحته خط', 'خط سفلي'], Italic: ['Italic', 'مائل'], Format: ['Format', 'BIU', 'التنسيق', 'تنسيق', 'تنسيق النص'], Paste: ['Paste', 'لصق'], Undo: ['Undo', 'تراجع'] };
const ITEM = { type: 'XCUIElementTypeMenuItem' }, LOW = { type: 'any', under: 172 };
const names = async (d, type) => { const out = []; for (const id of (await seek(d, `type == "${type}" AND visible == 1`)).slice(0, 40)) out.push((await what(d, id)).l); return out; };
/** A word of the note chosen by two taps. */
const choose = async (d, word) => {
  const p = await d.js(`for (const b of document.querySelectorAll('.ned > .nb')) { const w = document.createTreeWalker(b, 4); for (let n; (n = w.nextNode());) { const i = n.data.indexOf(${JSON.stringify(word)}); if (i < 0) continue; const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + ${word.length}); const q = r.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; } } return null`);
  if (!p) throw new Error(`«${word}» is not in the note`); await d.dtap(p[0], p[1]); await nap(1100); return d.js('return getSelection().toString()');
};
/** «Bold» or «Underline» of the menu over what is chosen: in it at once, or under «Format», or past its first page (the round button at its end). */
const menu = async (d, name) => {
  const way = []; if (await sys(d, NAMES[name], 600, ITEM)) return name;
  if (!await sys(d, NAMES.Format, 600, ITEM)) {
    const ids = await seek(d, 'type == "XCUIElementTypeMenuItem" AND visible == 1'), rs = []; for (const id of ids) rs.push((await d.ask('GET', `${d.s}/element/${id}/rect`)).value);
    if (!rs.length) return 'no menu'; const left = Math.min(...rs.map((r) => r.x)), r = rs.find((x) => x.x === left); await poke(d, left - 26, r.y + r.height / 2); way.push('more'); await nap(1100); way.push((await names(d, 'XCUIElementTypeMenuItem')).join(', '));
    // (its long list: its lines are of another kind, and the note's own bar has «عريض» and «تسطير» over them)
    if (await sys(d, NAMES[name], 600, LOW)) return [...way, name].join(' > '); if (!await sys(d, NAMES.Format, 2500, LOW)) return `no «Format»: ${way.join(' > ')}`;
  }
  way.push('Format'); await nap(1100); await d.shot(`menu-format-${name}`); return await sys(d, NAMES[name], 2500, LOW) ? [...way, name].join(' > ') : `no «${name}»: ${way.join(' > ')}: ${(await names(d, 'XCUIElementTypeMenuItem')).join(', ')}`;
};
const end = `const l = [...document.querySelectorAll('.ned > .nb')].at(-1), r = document.createRange(); r.selectNodeContents(l); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return l.textContent`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a note, by the keyboard', async () => { await d.js(`${P} await act('notes'); await nap(600); return 1`); await d.tapOn('[data-act=notenew]'); await nap(1600); await d.type('درس اليوم\nقال الأستاذ إنه حجة مطلقا في كل حال\nوالسطر الثالث هنا'); await nap(700); await d.shot('menu-note'); return d.js(HTML); }],
  ['«Bold» of the system\'s menu', async () => { const c = await choose(d, 'حجة'); await d.shot('menu-open'); const m = await menu(d, 'Bold'); await nap(900); await d.shot('menu-bold'); const h = await d.js(HTML); if (!/<b>\s*حجة\s*<\/b>/.test(h[1])) throw new Error(`${m} | chosen «${c}» | ${h[1]}`); return [m, c, h[1]]; }],
  ['«Underline» of it', async () => { const c = await choose(d, 'مطلقا'); const m = await menu(d, 'Underline'); await nap(900); const h = await d.js(HTML); if (!/<u>\s*مطلقا\s*<\/u>/.test(h[1])) throw new Error(`${m} | chosen «${c}» | ${h[1]}`); return [m, c, h[1]]; }],
  ['«Italic» of it: a note has none', async () => { const c = await choose(d, 'الأستاذ'); const m = await menu(d, 'Italic'); await nap(900); const h = await d.js(HTML); if (/<i|<em|italic/.test(h[1])) throw new Error(`${m} | chosen «${c}» | ${h[1]}`); return [m, c, h[1]]; }],
  ['the buttons over an iPad\'s keyboard', async () => {
    if (d.kind !== 'pad') return 'none on an iPhone'; const h0 = await d.js('return innerHeight') + d.off.y, low = [];
    for (const id of await seek(d, 'type == "XCUIElementTypeButton" AND visible == 1')) { const r = (await d.ask('GET', `${d.s}/element/${id}/rect`)).value; if (r.y >= h0 - 4) low.push(`${(await what(d, id)).l}@${Math.round(r.x)}`); }
    const out = [low]; await choose(d, 'الثالث'); for (const [n, re] of [['Bold', /<b>/], ['Underline', /<u>/]]) { const at = await sys(d, NAMES[n], 2500, { under: h0 - 4 }); await nap(800); const h = (await d.js(HTML)).at(-1); out.push([n, at, h]); if (at && !re.test(h)) throw new Error(JSON.stringify(out)); }
    return out;
  }],
  // (WebKit takes the space beside a word chosen by two taps away with it: the words pasted stood against the next one, khizana PR 429)
  ...[['at the head of a line', 'السطر'], ['in the middle of a line', 'مطلقا'], ['at the end of a line', 'هنا']].map(([where, word]) => [`words pasted over a word ${where}: the spaces beside it stay`, async () => {
    const LINE = `const l = [...document.querySelectorAll('.ned > .nb')].map((b) => b.textContent.replace(/\\u00a0/g, ' ')); return l.find((x) => x.includes(${JSON.stringify('WORD')}))`;
    execFileSync('xcrun', ['simctl', 'pbcopy', d.udid], { input: 'دليل قاطع', env: { ...process.env, LANG: 'en_US.UTF-8', LC_CTYPE: 'UTF-8' } });
    const was = await d.js(LINE.replace('WORD', word)), c = await choose(d, word), want = was.replace(c.trim() || word, 'دليل قاطع') /* (two taps take «والسطر» whole) */, m = await sys(d, NAMES.Paste, 3000, ITEM); await nap(1000); await d.allow(1200).catch(() => {});
    const now = await d.js(LINE.replace('WORD', 'دليل قاطع')); await d.js(`const l = [...document.querySelectorAll('.ned > .nb')].find((b) => b.textContent.includes('دليل قاطع')); return l.innerHTML`);
    if (now !== want) throw new Error(`${m} | chosen «${c}» | «${was}» became «${now}», not «${want}»`);
    // (one step back, as the reader asks for it: the note's own «تراجع» on every device, and an iPad's keyboard's. The word chosen is there again, and nothing
    //  written before the paste is gone)
    const all = async () => (await d.js(`return [...document.querySelectorAll('.ned > .nb')].map((b) => b.textContent.replace(/\\u00a0/g, ' ')).join(' ¦ ')`)), full = await all(), before = full.replace(now, was);
    const by = d.kind === 'pad' ? await sys(d, NAMES.Undo, 2500, { under: 300 }) : null; if (!by) await d.js(`document.activeElement.dispatchEvent(new InputEvent('beforeinput', { inputType: 'historyUndo', bubbles: true, cancelable: true })); return 1`); await nap(700);
    const back = await all(), sel = await d.js('return getSelection().toString()');
    if (back !== before) throw new Error(`one step back (${by || 'asked by the page'}): «${back}», not «${before}»`);
    return [c, now, 'back in one step', by || 'asked by the page', sel];
  }]),
  ['two lines pasted at the end', async () => {
    execFileSync('xcrun', ['simctl', 'pbcopy', d.udid], { input: 'سطر ملصق أول\nسطر ملصق ثان', env: { ...process.env, LANG: 'en_US.UTF-8', LC_CTYPE: 'UTF-8' } }); await d.js(end); await d.type(' ثم'); await nap(300); const c = await choose(d, 'ثم'); const m = await sys(d, NAMES.Paste, 3000, ITEM); await nap(1000); await d.allow(1200).catch(() => {});
    const h = await d.js(HTML); if (!m || !h.some((x) => x.includes('ملصق ثان'))) throw new Error(`${m} ${h.join(' ¦ ')}`); return [c, h.slice(2)];
  }],
  ['lines by the English keyboard\'s own return key', async () => {
    await d.js(end); let keys = ''; for (let i = 0; i < 12 && !keys; i++) { await nap(400); keys = (await names(d, 'XCUIElementTypeKey')).join(' ').slice(0, 90); } const out = [];
    for (let i = 0; i < 3; i++) { out.push(!!await sys(d, ['Return', 'return'], 3000)); await nap(350); await d.type(`سطر ${i + 1}`); await nap(250); }
    const h = await d.js(HTML), off = h.filter((x) => !/ (right|start)$/.test(x)); await d.shot('menu-english'); if (off.length) throw new Error(off.join(' ¦ ')); return [keys, out, h.length];
  }],
  ['… and the Arabic one\'s', async () => {
    const at = await sys(d, ['التبديل من المفاتيح الرومانية', 'Switch from Roman keys', 'Next keyboard', 'لوحة المفاتيح التالية', 'العربية', 'Arabic'], 3000); await nap(1200); if (await sys(d, ['Continue', 'متابعة'], 900)) await nap(1200); /* (the system's lesson, once) */ const keys = (await names(d, 'XCUIElementTypeKey')).join(' ').slice(0, 120), out = [at, keys];
    if (!/[ء-ي]/.test(keys.replace(/التبديل من المفاتيح الرومانية/g, ''))) throw new Error(`no Arabic keyboard: ${keys}`);
    for (let i = 0; i < 3; i++) { out.push(!!await sys(d, ['Return', 'return', 'إدخال', 'رجوع'], 3000)); await nap(350); for (const k of ['س', 'ط', 'ر']) await sys(d, [k], 1500); await nap(250); }
    const h = await d.js(HTML), off = h.filter((x) => !/ (right|start)$/.test(x)); await d.shot('menu-arabic'); out.push(h.slice(-3)); if (off.length) throw new Error(off.join(' ¦ ')); return out;
  }],
  ['undo by the system', async () => {
    const was = (await d.js(HTML)).join('|'); const at = d.kind === 'pad' ? await sys(d, NAMES.Undo, 2500, { under: 300 }) : null; await nap(900); const now = (await d.js(HTML)).join('|'); return [at, was === now ? 'nothing changed' : now.slice(-160)];
  }],
  ['as it was', async () => { await d.js('document.activeElement?.blur(); return 1'); await nap(900); return d.js(`${P} const l = (await api('mynotes').catch(() => null)) || S.notes; const mine = (l?.notes || []).filter((n) => /درس اليوم/.test(n.title || JSON.stringify(n))); for (const n of mine) await api('mynote_delete', { uid: n.uid }); await api('mynotes_empty').catch(() => {}); S.notes = null; await act('home'); return mine.length`); }],
];
