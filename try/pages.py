# pages.py file.pdf out p1 p2 ...: some of its pages as pictures, and what the file says of itself
import sys, pymupdf
d = pymupdf.open(sys.argv[1]); print(len(d), 'pages', d[2].rect, len(d.get_toc()), 'names', sorted({f[3] for i in (2, 8) for f in d.get_page_fonts(i)}))
for p in map(int, sys.argv[3:]):
    if p <= len(d): d[p - 1].get_pixmap(dpi=80).save(f'{sys.argv[2]}-{p:03}.png')
