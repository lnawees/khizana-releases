const { S } = await import('/js/state.js'); const { actions } = await import('/js/actions.js');
const raf = () => new Promise((r) => { requestAnimationFrame(r); }), el = (d = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, d); return e; }, out = [], nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
localStorage.setItem('khizana.keepBack', JSON.stringify('close'));
async function step(name, f, watch = 900) {
  const t0 = performance.now(); f(); const js = performance.now() - t0;
  await raf(); await raf(); const first = performance.now() - t0;
  let late = 0, worst = 0, last = performance.now(), n = 0; const end = last + watch;
  while (last < end) { await raf(); const now = performance.now(), d = now - last; n++; if (d > 34) late++; worst = Math.max(worst, d); last = now; }
  out.push(`${name}: js ${Math.round(js)}, seen ${Math.round(first)}, late ${late} of ${n}, worst ${Math.round(worst)}`);
}
for (const round of [1, 2]) {
  for (const [name, a, d] of [['home', 'drhome'], ['my books', 'mybooks'], ['all books', 'klib'], ['tools', 'soon', { v: 'tools' }], ['notes', 'notes'], ['settings', 'settings'], ['lexicon', 'lexicon'], ['prayers', 'adiya']]) {
    if (!actions[a]) { out.push(`${name}: no such action`); continue; }
    await step(`${round} ${name}`, () => { actions[a](el(d)); });
  }
  const books = await (await import('/js/api.js')).api('books', {}), b = (Array.isArray(books) ? books : books.books)[0];
  await step(`${round} a book`, () => { import('/js/reader.js').then((r) => r.openBook(b.id, 0, 2)); });
}
actions.drhome(el()); await nap(600); actions.klib(el()); await nap(3500);
const box = document.querySelector('[data-keep="main"]'), roll = box && box.scrollHeight > box.clientHeight + 50 ? box : document.scrollingElement;
let late = 0, worst = 0, last = performance.now(); const from = roll.scrollTop;
for (let i = 0; i < 240; i++) { roll.scrollTop += 40; await raf(); const now = performance.now(), d = now - last; if (d > 25) late++; worst = Math.max(worst, d); last = now; }
out.push(`all books rolled ${Math.round(roll.scrollTop - from)} px: late ${late} of 240, worst ${Math.round(worst)}; ${document.querySelectorAll('.cvb, .bk-cover, [class*=cover] img').length} covers`);
localStorage.removeItem('khizana.keepBack'); actions.drhome(el());
return out.join('\n');
