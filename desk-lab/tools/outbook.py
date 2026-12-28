# The trial library to export from: one book of 500 pages with a mark and a note, one with a table, one of three volumes, two of one name with notes.   outbook.py <sel.sqlite> <to>
import random, shutil, sqlite3, sys
random.seed(5); shutil.copy(sys.argv[1], sys.argv[2])
w = 'الكلام في هذه المسألة يقع في مقامين وقد تقدم في المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال بالإجماع فغير تام لاحتمال كونه مدركيا والعمدة هي الروايات المعتبرة التي رواها المشايخ في كتبهم'.split()
some = lambda n: ' '.join(random.choice(w) for _ in range(n))
c = sqlite3.connect(sys.argv[2]); q = c.execute
def text(): return '\n'.join(f'{some(28)} ({k}) {some(24)}.' for k in range(1, 5)), '\n'.join(f'({k}) {some(12)}.' for k in range(1, 5))
def part(book, ord, name, n):
    f = q('SELECT max(id) FROM pages').fetchone()[0] + 1; p = q('SELECT max(id) FROM parts').fetchone()[0] + 1
    q('INSERT INTO parts(id, book_id, ord, source_name, fingerprint, first_page, page_count) VALUES (?,?,?,?,?,?,?)', (p, book, ord, name, f'trial{p}', f, n))
    for i in range(n): t = text(); q('INSERT INTO pages(id, part_id, idx, label, text, notes) VALUES (?,?,?,?,?,?)', (f + i, p, i, str(i + 1), *t))
    for k in range(0, n, 20): q('INSERT INTO headings(part_id, ord, level, title, page_idx) VALUES (?,?,?,?,?)', (p, k // 20, 1 if k % 100 == 0 else 2, f'الفصل {k // 20 + 1}', k))
def book(title, vols):
    b = q('SELECT max(id) FROM books').fetchone()[0] + 1
    q("INSERT INTO books(id, title, category_id, cover, fingerprint, added_at, size) VALUES (?,?,1,'{}',?,1798314500,90000)", (b, title, f'trial-b{b}'))
    for i, n in enumerate(vols): part(b, i, str(i), n)
    return b
def note(b, page, text): q("INSERT INTO annotations(book_id, part_ord, page_idx, start, end, quote, context_before, context_after, kind, colour, note, created_at, updated_at) SELECT ?, 0, ?, 0, 12, substr(p.text, 1, 12), '', '', 'note', NULL, ?, 1798314600, 1798314600 FROM pages p JOIN parts t ON t.id = p.part_id WHERE t.book_id = ? AND t.ord = 0 AND p.idx = ?", (b, page, text, b, page))
long = book('كتاب التجربة الطويل', [500]); note(long, 3, 'ملاحظة على الكتاب الطويل')
q("INSERT INTO annotations(book_id, part_ord, page_idx, start, end, quote, context_before, context_after, kind, colour, created_at, updated_at) SELECT ?, 0, 4, 10, 60, substr(p.text, 11, 50), '', '', 'highlight', 'yellow', 1798314600, 1798314600 FROM pages p JOIN parts t ON t.id = p.part_id WHERE t.book_id = ? AND p.idx = 4", (long, long))
tab = book('كتاب فيه جدول', [6]); p = q('SELECT id FROM parts WHERE book_id = ?', (tab,)).fetchone()[0]
q('UPDATE pages SET text = ? WHERE part_id = ? AND idx = 2', (f'{some(20)}.\n[جدول: السور]\nالسورة\tعدد الآيات\tالنزول\nالفاتحة\t٧\tمكية\nالبقرة\t٢٨٦\tمدنية\nآل عمران\t٢٠٠\tمدنية\n\n{some(20)}.', p))
book('كتاب في ثلاثة أجزاء', [12, 14, 16])
for k in (1, 2): note(book('كتاب باسم واحد', [4]), k, f'ملاحظة الكتاب {k}')
q("DELETE FROM meta WHERE key = 'engine'"); c.commit(); q('PRAGMA wal_checkpoint(TRUNCATE)'); c.close()
