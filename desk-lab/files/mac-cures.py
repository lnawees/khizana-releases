# A trial: what is done for WebKit's slow painting on an iPhone and an iPad (PERF-4), on a Mac too.
import re, sys
kz = sys.argv[1] + '/app/ui/'
def put(name, *pairs):
    s = open(kz + name, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (name, s.count(a), a)
        s = s.replace(a, b)
    open(kz + name, 'w', encoding='utf-8').write(s)
put('js/cover.js',
    ("import { api, onIOS } from './api.js';", "import { api, onIOS, onMac } from './api.js';\nconst onWebKit = onIOS || onMac;"),
    ('const toInk = (el) => onIOS &&', 'const toInk = (el) => onWebKit &&'),
    ('export const shade = (r) => (!onIOS ||', 'export const shade = (r) => (!onWebKit ||'),
    ("const AT_ONCE = onIOS ?", "const AT_ONCE = onWebKit ?"))
put('js/pack.js', ("import { onIOS } from './api.js';", "import { onIOS, onMac } from './api.js';"), ('export const beside = () => onIOS &&', 'export const beside = () => (onIOS || onMac) &&'))
put('js/pdfview.js', ('const PAGE = onIOS ?', 'const PAGE = onIOS || onMac ?'))
css = open(kz + 'styles.css', encoding='utf-8').read().split('\n')
n = 0
for i, l in enumerate(css):
    if l.startswith(('body.ios .wsn {', '.shade1, .shade2, .shade3, body.ios .fc', 'body.ios :is(.card, .dlcard', 'body.ios .owncov {', 'body.ios .addoor {', '.cvb > i.black ~ .cvt', ':where(body.ios) .pgc .pgi')):
        css[i] = l.replace('body.ios', 'body:is(.ios, .mac)'); n += 1
assert n == 7, n
open(kz + 'styles.css', 'w', encoding='utf-8').write('\n'.join(css))
print('PERF-4 on a Mac too')
