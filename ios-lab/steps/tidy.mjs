// As a reader has it, for the steps after this one: the screen upright, the books other steps made taken out, a book read as one long
// page with its bars, nothing open over the first page.
import { nap } from '../tools/drive.mjs';
export default (d) => [
  ['upright', async () => { await d.open(); await nap(1500); await d.turn('PORTRAIT').catch(() => {}); await nap(900); return d.js('return [innerWidth, innerHeight]'); }],
  ['the steps\' own books taken out', () => d.js(`const { S, home, refreshLibrary } = await import('/js/state.js'), { api } = await import('/js/api.js'), { render } = await import('/js/app.js'); S.dialog = null; S.menu = null; S.ctx = null; home({ ask: false });
    const l = (await api('books')).filter((b) => !b.online && /^(كتاب من أربعين صفحة|كتاب معه نسخته|كتاب آخر|كتاب له نسخة|كتاب في الفقه وأصوله، الرقم)/.test(b.title)); for (const b of l) await api('delete_book', { id: b.id });
    S.fitPage = false; S.scroll = true; await refreshLibrary(); render(); return [l.length, S.books.filter((b) => !b.online).length];`)],
];
