# ANN-22 with a mouse on a Mac: words drawn over in a book, its footnotes and a tool, and the bar beside them.   python3 sel.py
import json, os, subprocess, time
H = os.environ['DESK'] + '/hand'; OUT = os.environ['OUT']
def page(code, t=30):
    r = subprocess.run(['curl', '-s', '-m', str(t), '--data-binary', code, f'http://127.0.0.1:9200/eval?d=mac&t={t*1000-500}'], capture_output=True, text=True).stdout
    try: j = json.loads(r)
    except Exception: return 'NO ANSWER ' + r[:200]
    return j.get('v') if j.get('ok') else 'FAILED ' + str(j.get('e'))
def hand(*a): subprocess.run([H, *map(str, a)])
def shot(n): subprocess.run(['screencapture', '-x', '-t', 'jpg', f'{OUT}/{n}.jpg'])
def say(n, *v): print(n + ':', json.dumps(v if len(v) > 1 else v[0], ensure_ascii=False), flush=True)
SEL = '''const s = getSelection(), b = document.querySelector('.selbar'), B = b?.getBoundingClientRect(), q = s.rangeCount && !s.isCollapsed ? [...s.getRangeAt(0).getClientRects()].filter((r) => r.width > 1 && r.height < 90) : [], t = String(s).replace(/\\s+/g, ' ');
return { n: t.length, s: t.length > 60 ? t.slice(0, 28) + ' … ' + t.slice(-28) : t, step: b?.dataset.step || '', desk: b?.classList.contains('desk'), keys: [...document.querySelectorAll('.selbar button')].map((x) => x.dataset.v || x.dataset.c).join(), bar: B && [B.left, B.top, B.right, B.bottom].map(Math.round), gap: B && q.length ? Math.round(Math.max(Math.min(...q.map((r) => r.top)) - B.bottom, B.top - Math.max(...q.map((r) => r.bottom)))) : null, menu: !!document.querySelector('.menu, .ctx'), size: innerWidth + 'x' + innerHeight }'''
def lines(css, i, j):  # the right end of the i-th line in sight and the middle of the j-th
    return page(f'''const o = []; for (const m of document.querySelectorAll({json.dumps(css)})) {{ const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) {{ if (!n.data.trim() || n.parentElement.closest('button, .fnref')) continue; const r = document.createRange(); r.selectNodeContents(n); for (const b of r.getClientRects()) if (b.width > 60 && b.top > 110 && b.bottom < innerHeight - 30) o.push([b.left, b.right, (b.top + b.bottom) / 2]); }} }}
      const L = []; for (const x of o.sort((a, b) => a[2] - b[2])) if (!L.length || x[2] - L.at(-1)[2] > 8) L.push(x); else {{ L.at(-1)[0] = Math.min(L.at(-1)[0], x[0]); L.at(-1)[1] = Math.max(L.at(-1)[1], x[1]); }}
      const a = L[{i}], b = L[{j}]; return a && b ? [a[1] - 30, a[2], (b[0] + b[1]) / 2, b[2]].map(Math.round) : 'only ' + L.length + ' lines' ''')
def drag(css, i, j, ms=900):
    p = lines(css, i, j)
    if isinstance(p, str): say('NO LINES', p); return None
    hand('drag', p[0], p[1] + 31, p[2], p[3] + 31, ms); time.sleep(1); return page(SEL)
def press(v):
    p = page(f'''const r = document.querySelector('.selbar [data-v="{v}"], .selbar [data-c="{v}"]')?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2].map(Math.round)''')
    if not isinstance(p, list): return f'no {v} on the bar'
    hand('click', p[0], p[1] + 31); time.sleep(1); return page(SEL)
def away(): hand('click', 120, 500); time.sleep(.6)
def walk(n, css, i=1, j=4):
    say(n + ' drawn over', drag(css, i, j)); shot(n + '-drawn')
    say(n + ' quickly', (away(), drag(css, i, j, 180))[1])
    subprocess.run('printf none | pbcopy', shell=True); say(n + ' copied', press('copy')); s = subprocess.run(['pbpaste'], capture_output=True, env={**os.environ, 'LANG': 'en_US.UTF-8'}).stdout.decode('utf-8', 'replace'); say(n + ' on the clipboard', s[:60], len(s)); shot(n + '-copied'); away()
    drag(css, i, j); say(n + ' highlighted', press('hl')); shot(n + '-marked'); say(n + ' a line', press('line')); away()
    drag(css, i + 4, j + 3); say(n + ' note', press('note')); time.sleep(.6); hand('text', 'ينظر الباب'); time.sleep(1.4); shot(n + '-note')
    say(n + ' its window', page('''const w = document.querySelector('.dialog.nswin'), t = w?.querySelector('textarea'); return w && [document.activeElement === t, t.value]''')); hand('key', 'escape'); time.sleep(1)
    drag(css, i + 1, j - 1); say(n + ' «⋯»', press('more')); shot(n + '-more'); hand('key', 'escape'); time.sleep(.5); away()
    say(n + ' left', page(SEL))
if __name__ == '__main__':
    say('book', page('''const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'); S.scroll = true; await openBook(1, 0, 4, null, { fresh: true }); await new Promise((f) => setTimeout(f, 2500)); return [innerWidth, innerHeight, document.body.className]'''))
    walk('text', 'article.paper [data-text]')
    page('''document.querySelector('article.paper .notes').scrollIntoView({ block: 'center' }); return 1'''); time.sleep(1)
    walk('foot', 'article.paper .notes', 0, 3)
    say('sharh', page('''const { actions } = await import('/js/actions.js'), { S } = await import('/js/state.js'); actions.shuruh({ dataset: { v: '194' } }); await new Promise((f) => setTimeout(f, 3000)); if (S.shr?.mode !== 'start') { try { actions.shrpickgo({ dataset: {} }); } catch { } await new Promise((f) => setTimeout(f, 2500)); } actions.shrtoc({ dataset: { v: '9' } }); await new Promise((f) => setTimeout(f, 5000)); return document.querySelectorAll('.shr-t').length'''))
    walk('sharh', '.shr-t', 0, 2)
    say('dua', page('''(await import('/js/adiya.js')).openAdiyaText('m126.4'); await new Promise((f) => setTimeout(f, 5000)); return document.querySelectorAll('.adprint [data-o]').length'''))
    walk('dua', '.adprint')
