import os, sys; os.chdir(sys.argv[1])
# (run in khizana once the iPhone's last change to a PDF's pages is in) the screen's dots counted by `dots` there too
p='app/ui/js/pdfview.js'; s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
import re
m=re.search(r"import \{([^}]*)\} from './api.js';",s); names=[x.strip() for x in m.group(1).split(',')]
if 'dots' not in names: names.append('dots')
names=sorted(names,key=lambda x:x.lower()); s=s.replace(m.group(0),"import { "+', '.join(names)+" } from './api.js';")
one("  let k = Math.min(window.devicePixelRatio || 1, 3);\n","  let k = Math.min(dots(), 3);\n")
one("    const k = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(","    const k = Math.min(dots(), 3, Math.sqrt(")
one("Math.min(2, devicePixelRatio || 1)","Math.min(2, dots())")
one("/** The window was resized: keep the split inside it. */\nwindow.addEventListener('resize', () => { if (P) place(); });\n",
"/** The window was resized: keep the split inside it. Carried to a screen of other dots (PLAT-18), its pages are drawn for that one. */\nlet dotsWere = dots();\nwindow.addEventListener('resize', () => {\n  if (P) place();\n  if (dots() !== dotsWere) { dotsWere = dots(); if (P) update(); }\n});\n")
assert 'devicePixelRatio' not in s
open(p,'w',encoding='utf-8').write(s)
