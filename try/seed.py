# A long book of made-up words, 650 pages with footnotes: seed.py <folder>
import os, random, sys
d = sys.argv[1]; os.makedirs(d, exist_ok=True); random.seed(7)
w = 'الكلام في هذه المسألة يقع مقامين وقد تقدم المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال عليه بالإجماع فغير تام لاحتمال كونه مدركيا والعمدة إطلاق الروايات المعتبرة'.split()
def page(k): return '\n'.join(' '.join(random.choice(w) for _ in range(45)) + '.' for _ in range(k))
open(os.path.join(d, 'long.txt'), 'w', encoding='utf-8').write('\n'.join(f'ص {p}\n{page(5)}\n' for p in range(1, 651)))
