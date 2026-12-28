# The trial library with its first book as long as a real one: pages of several paragraphs, footnotes of several lines.   selbook.py <library.sqlite> <to>
import random, shutil, sqlite3, sys
random.seed(11); shutil.copy(sys.argv[1], sys.argv[2])
w = 'الكلام في هذه المسألة يقع في مقامين وقد تقدم في المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال بالإجماع فغير تام لاحتمال كونه مدركيا والعمدة هي الروايات المعتبرة التي رواها المشايخ في كتبهم'.split()
some = lambda n: ' '.join(random.choice(w) for _ in range(n))
c = sqlite3.connect(sys.argv[2])
for (i,) in c.execute('SELECT id FROM pages WHERE part_id = 1 ORDER BY idx').fetchall():
    text = '\n'.join(f'{some(28)} ({k}) {some(24)}.' for k in range(1, 5))
    notes = '\n'.join(f'({k}) {some(9 + 6 * k)}.' for k in range(1, 5))
    c.execute('UPDATE pages SET text = ?, notes = ? WHERE id = ?', (text, notes, i))
c.execute("DELETE FROM meta WHERE key = 'engine'"); c.commit(); c.execute('PRAGMA wal_checkpoint(TRUNCATE)'); c.close()
