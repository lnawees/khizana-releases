// «Smart delete»: a word of a note chosen by two taps, then taken away or written over by the page itself in each of the ways it has: which of them
// leaves the space beside the word? (khizana PR 429 chooses the word again letter by letter first, and the space goes all the same on an iPhone.)
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (a, d = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, d); return actions[a](b); };`;
const LINE = 'قال الأستاذ إنه حجة مطلقا في كل حال', WORD = 'مطلقا';
const SEL = `const s = getSelection(), r = s.rangeCount && s.getRangeAt(0), root = document.querySelector('.ned');`;
const AGAIN = `const [a, ao, z, zo] = [r.startContainer, r.startOffset, r.endContainer, r.endOffset];`;
const WAYS = {
  'delete, as it is': `${SEL} document.execCommand('delete');`,
  'collapsed and chosen again by addRange, then delete': `${SEL} ${AGAIN} s.collapse(a, ao); const q = document.createRange(); q.setStart(a, ao); q.setEnd(z, zo); s.removeAllRanges(); s.addRange(q); document.execCommand('delete');`,
  'chosen again by setBaseAndExtent, then delete': `${SEL} ${AGAIN} s.collapse(a, ao); s.setBaseAndExtent(a, ao, z, zo); document.execCommand('delete');`,
  'chosen again by extend, then delete': `${SEL} ${AGAIN} s.collapse(a, ao); s.extend(z, zo); document.execCommand('delete');`,
  'chosen letter by letter by modify, then delete': `${SEL} ${AGAIN} const n = r.toString().length; s.collapse(a, ao); for (let i = 0; i < n; i++) s.modify('extend', 'forward', 'character'); document.execCommand('delete');`,
  'chosen again a frame later, then delete': `${SEL} ${AGAIN} s.collapse(a, ao); await nap(60); s.setBaseAndExtent(a, ao, z, zo); await nap(60); document.execCommand('delete');`,
  'insertText over it': `${SEL} document.execCommand('insertText', false, 'دليل');`,
  'insertText over it, then delete of what was written': `${SEL} document.execCommand('insertText', false, 'x'); document.execCommand('delete');`,
  'deleteContents of the range': `${SEL} r.deleteContents();`,
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a note, by the keyboard', async () => { await d.js(`${P} await act('notes'); await nap(600); return 1`); await d.tapOn('[data-act=notenew]'); await nap(1600); await d.type(`العنوان\n${LINE}`); await nap(500); return d.js(`return [...document.querySelectorAll('.ned > .nb')].map((b) => b.textContent)`); }],
  ...Object.entries(WAYS).map(([name, js]) => [name, async () => {
    const put = await d.js(`${P} const l = document.querySelectorAll('.ned > .nb')[1]; l.textContent = ${JSON.stringify(LINE)}; l.dispatchEvent(new InputEvent('input', { bubbles: true })); await nap(400);
      const n = document.querySelectorAll('.ned > .nb')[1].firstChild, i = n.data.indexOf(${JSON.stringify(WORD)}), q = document.createRange(); q.setStart(n, i); q.setEnd(n, i + ${WORD.length}); const b = q.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]`);
    await d.dtap(put[0], put[1]); await nap(900);
    return d.js(`${P} window.__bi = []; const told = (ev) => window.__bi.push(ev.type + ':' + ev.inputType + ':' + (ev.data ?? '')); document.addEventListener('beforeinput', told, true); document.addEventListener('input', told, true);
      const chosen = getSelection().toString(); await (async () => { ${js} })(); await nap(200); document.removeEventListener('beforeinput', told, true); document.removeEventListener('input', told, true);
      return { chosen, line: document.querySelectorAll('.ned > .nb')[1]?.textContent.replace(/\\u00a0/g, '_'), told: window.__bi }`);
  }]),
  ['the note gone', async () => d.js(`${P} document.activeElement?.blur(); await nap(500); const { api } = await import('/js/api.js'); return Object.keys(actions).filter((k) => /^note/.test(k)).join(' ')`)],
];
