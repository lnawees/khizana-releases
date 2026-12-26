"""What a library holds, read beside the program: books.py <library.sqlite>"""
import sqlite3, sys
c = sqlite3.connect(f'file:{sys.argv[1]}?mode=ro', uri=True, timeout=20)
q = lambda s: c.execute(s).fetchall()
print('check:', q('pragma quick_check')[0][0], '| version', q('pragma user_version')[0][0])
for t in ('books', 'pages', 'annotations', 'notes'):
    try: print(t, q(f'select count(*) from {t}')[0][0])
    except sqlite3.Error as e: print(t, e)
print([r[0] for r in q('select title from books order by id')])
