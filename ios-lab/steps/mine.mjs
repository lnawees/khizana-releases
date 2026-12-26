// What is the reader's own: a backup kept in «الملفات» and brought back from there, and a cover from their own pictures.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const ID = 'element-6066-11e4-a52e-4f735466cecf';
/** Presses a thing of the system's own windows, by its words (their places are counted from their own corner: pressed by itself). */
async function sys(d, words, t = 9000, kind = '') {
  let last = '';
  for (const end = Date.now() + t; ; await nap(500)) {
    for (const w of words) {
      try {
        const l = (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: `${kind ? `type == "${kind}" AND ` : ''}(label == "${w}" OR name == "${w}" OR label BEGINSWITH "${w}"${w.length > 12 ? ` OR label CONTAINS "${w}"` : ''})` })).value;
        if (l.length) { await d.ask('POST', `${d.s}/element/${l.at(-1)[ID] || l.at(-1).ELEMENT}/click`, {}); return w; }
      } catch (e) { last = e.message; }
    }
    if (Date.now() > end) throw new Error(`the system shows none of ${words} ${last}`);
  }
}
const D = `const { S } = await import('/js/state.js'); const x = S.dialog; return x && { kind: x.kind, busy: x.busy, done: x.done, path: x.path?.split('/').pop(), plan: x.plan && JSON.stringify(x.plan).slice(0, 160), words: document.querySelector('.overlay')?.innerText.replace(/\\s+/g, ' ').slice(0, 220) }`;
const act = (d, a) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${a}(document.createElement('b')); return 1`);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['a backup', async () => { await act(d, 'backupdlg'); await nap(900); await d.shot('backup'); await d.tapOn('[data-act=dobackup]'); await nap(4000); await d.shot('backup-where'); const b = await sys(d, ['Save', 'حفظ', 'Move', 'نقل'], 45e3, 'XCUIElementTypeButton');
    // (one of the same day is there already: the system asks)
    try { await sys(d, ['Replace', 'استبدال'], 4000, 'XCUIElementTypeButton'); } catch { /* the first of the day */ }
    await d.until(`const { S } = await import('/js/state.js'); return S.dialog?.done`, 20e3); await d.shot('backup-done'); return [b, await d.js(D)]; }],
  ['brought back', async () => { await act(d, 'closedialog'); await act(d, 'restoredlg'); await nap(700); await d.tapOn('[data-act=pickbackup]'); await nap(4000); await d.shot('restore-which'); let b = await sys(d, ['نسخة احتياطية - '], 45e3); const plan = (t) => d.until(`const { S } = await import('/js/state.js'); return S.dialog?.plan`, t);
    // (a slow Mac: the window of files was still coming up under the press)
    for (const kind of ['XCUIElementTypeCell', '', null]) { try { await plan(kind === null ? 20e3 : 8e3); break; } catch (e) { if (kind === null) throw e; await d.shot('restore-again'); b = [b, kind, await sys(d, ['نسخة احتياطية - '], 9000, kind)]; } }
    await d.shot('restore-plan'); return [b, await d.js(D)]; }],
  ['into the library', async () => { await d.tapOn('[data-act=dorestore]'); await d.until(`const { S } = await import('/js/state.js'); return S.dialog?.done`, 30e3); await d.shot('restored'); return d.js(D); }],
  ['a book’s own cover', async () => {
    try { await sys(d, ['Close', 'Cancel', 'إلغاء', 'إغلاق'], 1500, 'XCUIElementTypeButton'); } catch { /* none open */ }
    await act(d, 'closedialog');
    await d.js(`const { S } = await import('/js/state.js'); const { editBook } = await import('/js/app.js'); await editBook(S.books[0].id, 'edit'); return 1`); await nap(1500); await d.shot('edit');
    await d.tapOn('label.btn', 'ارفع'); await nap(2500); await d.shot('cover-menu'); const b = await sys(d, ['Photo Library', 'مكتبة الصور'], 30e3); await nap(4000); await d.shot('cover-photos'); return b; }],
  ['the first picture', async () => {
    const l = (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: 'type == "XCUIElementTypeImage" AND label CONTAINS "Photo"' })).value; if (!l.length) throw new Error('no pictures seen');
    await d.ask('POST', `${d.s}/element/${l[0][ID] || l[0].ELEMENT}/click`, {}); await nap(2500); await d.shot('cover-chosen');
    try { await sys(d, ['Add', 'Done', 'إضافة', 'تم'], 2500, 'XCUIElementTypeButton'); } catch { /* taken at once */ }
    await nap(2500); await d.shot('cover-on'); return d.js(`const { S } = await import('/js/state.js'); const c = S.add?.cover || {}; return { image: (c.image || '').slice(0, 40), size: (c.image || '').length, view: S.view, dialog: S.dialog?.kind }`); }],
  ['«مشاركة»', async () => { await d.js(`window.kzShare = 'waiting'; window.__TAURI__.core.invoke('plugin:khizana|share', { text: 'من مكتبة خزانة: نصّ للتجربة', title: 'كتاب' }).then(() => { window.kzShare = 'shown'; }, (e) => { window.kzShare = 'error: ' + e; }); return 1`); await nap(3500); await d.shot('share'); let b = ''; try { b = await sys(d, ['Close', 'إغلاق', 'header.closeButton'], 3000); } catch { await d.tap(30, 500); } await nap(1500); await d.shot('share-gone'); return [b, await d.js('return [window.kzShare, innerWidth, innerHeight]')]; }],
];
