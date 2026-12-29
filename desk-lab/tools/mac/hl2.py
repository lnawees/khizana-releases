# ANN-3 (1.1.2) with a mouse on a Mac: words highlighted already, drawn over again: another colour, the bin, «تراجع».   python3 hl2.py
import json, sys, time
from sel import away, drag, hand, page, press, say, shot, SEL
MARK = lambda root: f'[...document.querySelectorAll({json.dumps(root)})].flatMap((x) => [...x.querySelectorAll("[data-ann], .ann-hl, .ann-line, .shr-hl")])'
look = lambda root='article.paper': page(f'return [...new Set({MARK(root)}.map((e) => (e.classList.contains("ann-line") ? "line" : (e.style.background.match(/--hl-(\\w+)/) || [])[1] || "?")))].join()')
words = lambda root='article.paper': page(f'return {MARK(root)}.map((e) => e.textContent).join("")')
bad = 0
def ok(n, good, *v):
    global bad; bad += not good; print('ok  ' if good else 'FAIL', n + ':', json.dumps(v, ensure_ascii=False), flush=True)
def box(root):  # the first piece of the mark in sight: its left, right and middle
    return page(f'const r = {MARK(root)}.flatMap((e) => [...e.getClientRects()]).filter((r) => r.width > 24 && r.top > 90 && r.bottom < innerHeight - 40)[0]; return r && [r.left, r.right, r.y + r.height / 2].map(Math.round)')
def walk(n, css, root, i=1, j=3):
    drag(css, i, j); press('hl'); w, first = words(root), look(root); away()
    b = box(root)
    if not isinstance(b, list): return ok(n, False, 'no mark in sight', b)
    m = (b[0] + b[1]) // 2; hand('drag', min(b[1] - 6, m + 60), b[2] + 31, max(b[0] + 6, m - 60), b[2] + 31, 500); time.sleep(1); s = page(SEL)
    press('hl'); press('blue'); a = look(root); shot(n + '-blue'); press('pink'); p, w2 = look(root), words(root)
    ok(n + ' again, blue, pink', a == 'blue' and p == 'pink' and w == w2, first, s if not isinstance(s, dict) else [s['s'], s['step']], a, p, w == w2)
    press('unmark'); shot(n + '-bin'); ok(n + ' the bin', look(root) == '', look(root))
    return w
say('book', page('''const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'), { api } = await import('/js/api.js'); S.scroll = true; for (const m of await api('annotations', { book: 1 })) await api('delete_annotation', { id: m.id }).catch(() => 0); await openBook(1, 0, 4, null, { fresh: true }); await new Promise((f) => setTimeout(f, 2500)); return [innerWidth, innerHeight, S.version]'''))
w = walk('text', 'article.paper [data-text]', 'article.paper')
p = page('''const r = document.querySelector('.toast [data-act="undo"]')?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2].map(Math.round)''')
if isinstance(p, list): hand('click', p[0], p[1] + 31); time.sleep(1)
ok('«تراجع»', look() == 'pink' and words() == w, look(), p); shot('undo')
b = box('article.paper'); hand('click', (b[0] + b[1]) // 2, b[2] + 31); time.sleep(1); press('green'); a = look(); press('unmark'); ok('a click on it, green, the bin', a == 'green' and look() == '', a, look())
page('''const { S } = await import('/js/state.js'), { api } = await import('/js/api.js'), { refreshMarks } = await import('/js/reader.js'); for (const colour of ['green', 'purple', 'blue']) await api('add_annotation', { book: 1, part: 0, page: S.reader.idx, kind: 'highlight', colour, start: 20, end: 90 }); await refreshMarks(); await new Promise((f) => setTimeout(f, 900)); document.querySelector('article.paper [data-ann]')?.scrollIntoView({ block: 'center' }); return 1'''); time.sleep(1)
a = look(); b = box('article.paper'); hand('click', (b[0] + b[1]) // 2, b[2] + 31); time.sleep(1); press('pink'); c = look(); shot('three'); press('unmark'); ok('three an older program hid', a == 'blue' and c == 'pink' and look() == '', a, c, look())
page('''[...document.querySelectorAll('article.paper .notes')].find((e) => e.getBoundingClientRect().bottom > 0).scrollIntoView({ block: 'center' }); return 1'''); time.sleep(1)
walk('foot', 'article.paper .notes', 'article.paper', 0, 2)
say('sharh', page('''const { actions } = await import('/js/actions.js'), { S } = await import('/js/state.js'); actions.shuruh({ dataset: { v: '194' } }); await new Promise((f) => setTimeout(f, 3000)); if (S.shr?.mode !== 'start') { try { actions.shrpickgo({ dataset: {} }); } catch { } await new Promise((f) => setTimeout(f, 2500)); } actions.shrtoc({ dataset: { v: '9' } }); await new Promise((f) => setTimeout(f, 5000)); return document.querySelectorAll('.shr-t').length''', 40))
walk('sharh', '.shr-t', 'main', 0, 2)
say('dua', page('''(await import('/js/adiya.js')).openAdiyaText('m126.4'); await new Promise((f) => setTimeout(f, 5000)); return document.querySelectorAll('.adprint [data-o]').length'''))
walk('dua', '.adprint', '.adprint')
print(f'{bad} failed' if bad else 'all well')
