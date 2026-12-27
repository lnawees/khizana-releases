#!/bin/bash
# A folder of books on the phone, in folders of its own: Download/كتب
A=$ANDROID_HOME/platform-tools/adb
S=/tmp/seed/كتب; rm -rf /tmp/seed; mkdir -p "$S/الفقه/جواهر الكلام" "$S/الأصول" "$S/.مخفي"
python3 - "$S" <<'PY'
import os, sys, random
s = sys.argv[1]; random.seed(7)
w = 'الكلام في هذه المسألة يقع مقامين وقد تقدم المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال عليه بالإجماع فغير تام لاحتمال كونه مدركيا والعمدة إطلاق الروايات المعتبرة'.split()
def page(k): return '\n'.join(' '.join(random.choice(w) for _ in range(45)) + '.' for _ in range(k))
def book(f, n, k): open(os.path.join(s, f), 'w', encoding='utf-8').write('\n'.join(f'ص {p}\n{page(k)}\n' for p in range(1, n + 1)))
book('الأصول/كفاية الأصول.txt', 40, 5)
book('الأصول/كتاب طويل.txt', 650, 6)
for v in (1, 2, 3): book(f'الفقه/جواهر الكلام/جواهر الكلام ج{v}.txt', 12, 4)
open(os.path.join(s, 'الفقه/صورة.jpg'), 'wb').write(b'\xff\xd8\xff\xe0 not a book')
open(os.path.join(s, '.مخفي/مخفي.txt'), 'w', encoding='utf-8').write('هذا ملف مخفي. ' * 40)
PY
$A shell 'rm -rf /sdcard/Download/*; mkdir -p /sdcard/Download'; $A push "$S" /sdcard/Download/ > /dev/null; $A shell 'ls -R /sdcard/Download | head -30'
