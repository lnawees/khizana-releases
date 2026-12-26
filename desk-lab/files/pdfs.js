// A book's PDF and a book of «المطبعة», made as the program makes them; `A.dir` the folder, `A.sep` its sign
const { api, exportPdf, pressPdf, wordDocs, appVersion, edition } = await import('/js/api.js'), { lookSet } = await import('/js/press/looks.js');
const said = { version: await appVersion(), edition: await edition(), agent: navigator.userAgent };
const books = await api('books', {}).catch((e) => String(e?.message || e)), list = Array.isArray(books) ? books : books?.books || [];
said.books = list.map((b) => b.title); const t0 = performance.now(), to = (n) => A.dir + A.sep + n;
const html = await api('export_html', { book: list[0].id, options: { notes: true, highlights: true, pages: true, pdf: true } });
await exportPdf(html, to('كتاب مصدَّر.pdf')); said.exported = Math.round(performance.now() - t0);
const text = 'هذا كلام للتجربة يُكتب ليُطبع في صفحات كتاب له مقاسه، وفيه ما يكفي من الكلمات ليمتدّ على أكثر من سطر واحد من سطور الصفحة. ', blocks = [];
for (let c = 1; c <= 6; c++) { blocks.push({ t: 'h', l: 1, r: [{ s: `الباب ${['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'][c - 1]}` }] }); for (let p = 0; p < 9; p++) blocks.push({ t: 'p', r: [{ s: text.repeat(3 + (p % 3)) }, ...(p % 4 === 1 ? [{ n: `${c}-${p}` }] : [])] }); }
const notes = Object.fromEntries(blocks.flatMap((b) => b.r).filter((x) => x.n).map((x) => [x.n, [{ r: [{ s: 'المصدر نفسه، ج ٢، ص ١٥٣.' }] }]]));
const meta = { title: 'كتاب التجربة', author: 'مؤلف التجربة' }, set = { look: 1, size: 'wz', lead: 'mid', pt: 0, tocAt: 'end', each: true, start: 1, sheet: 'one', hfont: 'as', two: false, ink: '#000000', ink2: '#7A1F2B', ...lookSet(1), kind: 'book', meta, files: 1, side: true };
const t1 = performance.now(); await pressPdf({ doc: { blocks, notes, meta }, set, name: 'كتاب التجربة' }, to('كتاب مطبوع.pdf'), (n) => { said.laid = n; }); said.pressed = Math.round(performance.now() - t1);
try { said.word = await wordDocs(); } catch (e) { said.word = String(e?.message || e); }
return said;
