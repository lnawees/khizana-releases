# The rest of 1.1.1 on a Mac: a new user, the mushaf's bar, exports, covers, a فهرس made by hand, two books of one name.   python3 rest.py new | rest
import glob, os, subprocess, sys, time
LOST = False
from sel import SEL, away, hand, page, press, say, shot
def osa(s): return subprocess.run(['osascript', '-e', s], capture_output=True, text=True).stdout.strip()
def act(a, **v): return page('''const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, %s); setTimeout(() => actions[%s](el), 30); return 1''' % (__import__('json').dumps(v), __import__('json').dumps(a)))
def click(css, words=''):
    p = page('''const e = [...document.querySelectorAll(%s)].find((x) => x.getClientRects().length && x.innerText.includes(%s)); if (e) { const q = e.getBoundingClientRect(); if (q.top < 40 || q.bottom > innerHeight - 20) { e.scrollIntoView({ block: 'center' }); await new Promise((f) => setTimeout(f, 500)); } } const r = e?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2].map(Math.round)''' % (__import__('json').dumps(css), __import__('json').dumps(words)))
    if not isinstance(p, list): say('NOT THERE', css, words); return False
    hand('click', p[0], p[1] + 31); return True
def out(name, title, sets, folder=False):
    global LOST
    if LOST: return say(name, 'left out: the Mac showed no window that saves')
    page('''const { S } = await import('/js/state.js'); window.__b = String(S.books.find((b) => b.title === '%s')?.id || ''); return __b''' % title)
    page('''const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); el.dataset.id = __b; setTimeout(() => actions.exportdlg(el), 30); return 1'''); time.sleep(1.5)
    for s in sets: click('.dialog ' + s); time.sleep(.5)
    shot(name + '-window'); click('.dialog [data-act="doexport"]')
    t = time.time(); n = '1' # (the system's own window that saves: a sheet of Khizana's; the first time it takes its time)
    while time.time() - t < 90 and n in ('', '1'): time.sleep(.5); n = osa('tell application "System Events" to tell process "Khizana" to get (count of windows) + (count of sheets of window 1)')
    say(name + ': the window that saves', n, round(time.time() - t, 1)); time.sleep(1.5); shot(name + '-panel')
    hand('key', 'return'); t = time.time()
    r = None
    while time.time() - t < 200:
        r = page('''const { S } = await import('/js/state.js'); const x = S.dialog; return x && { kind: x.kind, busy: !!x.busy, said: x.said || '', done: x.done || '', saved: x.saved || '', text: x.text || '', buttons: [...document.querySelectorAll('.dialog .savedline button')].map((b) => b.innerText.trim()) }''', 8)
        if isinstance(r, dict) and (r['done'] or r['kind'] != 'export'): break
        if not isinstance(r, dict) and time.time() - t > 40: break
        time.sleep(.4)
    LOST = not isinstance(r, dict)
    say(name, round(time.time() - t, 1), r); shot(name + '-done')
    f = r.get('saved') if isinstance(r, dict) else ''
    if f: say(name + ' file', os.popen('ls -la "%s"' % f).read().strip()[-160:])
    if f and f.endswith('.pdf'): subprocess.run(['cp', f, os.environ['OUT'] + '/' + name + '.pdf'])
    elif f and os.path.isfile(f): subprocess.run(['cp', f, os.environ['OUT'] + '/' + name + os.path.splitext(f)[1]])
    elif f: say(name + ' files', os.popen('ls -la "%s"' % f).read())
    return r
if sys.argv[1] == 'new':
    time.sleep(2); shot('welcome'); say('welcome', page('''return !!document.querySelector('[data-in=welname]')'''))
    click('[data-in=welname]'); time.sleep(.5); hand('text', 'قارئ'); time.sleep(.6); click('[data-act=welgo]'); time.sleep(2)
    for i in range(8):
        g = page('''const d = document.querySelector('.dialog'); return document.querySelector('.gd-kicker') && [document.querySelector('.gd-kicker').innerText, d.innerText.replace(/\\s+/g, ' ').slice(0, 200), d.querySelector('img')?.getAttribute('src'), d.querySelector('img')?.naturalWidth]''')
        if not g: break
        say('page ' + str(i + 1), g); shot('intro-%d' % (i + 1)); click('.gd-next'); time.sleep(1)
    time.sleep(1.5); shot('home'); say('then', page('''return { dialog: document.querySelector('.dialog')?.innerText.slice(0, 100) || '', tip: document.querySelector('.fst-layer')?.innerText.slice(0, 160) || '' }'''))
else:
    if sys.argv[1] == 'rest':
        say('mushaf', page('''const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); await new Promise((f) => setTimeout(f, 5000)); const w = [...document.querySelectorAll('.mushaf .mw')].map((e) => e.getBoundingClientRect()).filter((r) => r.top > 170 && r.bottom < innerHeight - 40), a = w[3], b = w[Math.min(w.length - 1, 24)]; return window.__m = a && [a.x + a.width / 2, a.y + a.height / 2, b.x + b.width / 2, b.y + b.height / 2].map(Math.round)'''))
        p = page('return window.__m')
        if isinstance(p, list): hand('drag', p[0], p[1] + 31, p[2], p[3] + 31, 700); time.sleep(1.2); say('mushaf drawn', page(SEL)); shot('mushaf-drawn'); say('mushaf copied', press('copy')); shot('mushaf-copied'); away()
        say('books', page('''const { S } = await import('/js/state.js'); return S.books.map((b) => b.title + ' ' + b.pages)'''))
        out('pdf500', 'كتاب التجربة الطويل', []); 
        r = page('''return [...document.querySelectorAll('.dialog .savedline button')].map((b) => b.dataset.act)'''); say('its two buttons', r)
        click('.dialog .savedline button', 'افتح الملف'); time.sleep(4); shot('opened-file'); say('in front', osa('tell application "System Events" to get name of first process whose frontmost is true')); osa('tell application id "org.khizanalibrary.app" to activate'); time.sleep(1)
        click('.dialog .savedline button', 'افتح المجلد'); time.sleep(3); shot('opened-folder'); say('in front', osa('tell application "System Events" to get name of first process whose frontmost is true')); osa('tell application id "org.khizanalibrary.app" to activate'); time.sleep(1); act('closedialog')
        out('word500', 'كتاب التجربة الطويل', ['[data-act="expset"][data-v="docx"]']); act('closedialog'); time.sleep(.6)
        out('table', 'كتاب فيه جدول', []); act('closedialog'); time.sleep(.6)
        out('each', 'كتاب في ثلاثة أجزاء', ['[data-act="expeach"][data-v="each"]'], True); act('closedialog'); time.sleep(.6)
    act('notes'); time.sleep(3); act('notefolder', v='all'); time.sleep(1); act('noteorder', v='book'); time.sleep(1.5); say('by books', page('''return document.querySelector('main')?.innerText.replace(/\\s+/g, ' ').slice(0, 700)''')); shot('notes')
    for v in (0, 1, 2): say('minya', page('''const { openBook } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await openBook(1000023555, %d, 5); await new Promise((f) => setTimeout(f, 4000)); const t = S.reader?.detail?.toc || []; return [%d, t.filter((x) => x.part === %d).length, t.length]''' % (v, v, v), 60))
    shot('minya')
    act('klib'); time.sleep(6)
    if not page('''return !!document.querySelector('.ktile .kcv')'''): act('libview', v='covers'); time.sleep(6)
    shot('covers'); page('''window.__c = []; new MutationObserver((m) => { for (const x of m) if (x.target.classList?.contains('coming')) __c.push((x.target.dataset.act || x.target.tagName) + ' ' + x.target.innerText.slice(0, 20)); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] }); return 1''')
    click('.ktile .kcv'); time.sleep(3); shot('book-window'); say('window', page('''return [(await import('/js/state.js')).S.dialog?.kind, !!document.querySelector('.bigcov')]''')); click('[data-act="cardcoverbig"]'); time.sleep(1.2); shot('big-cover'); say('cover', page('''return !!document.querySelector('.bigcov')''')); hand('key', 'esc'); time.sleep(.8); say('after Esc', page('''return [!!document.querySelector('.bigcov'), !!document.querySelector('[data-act="cardcoverbig"]')]'''))
    click('[data-act="onreadbook"]'); time.sleep(6); say('coming', page('return __c')); shot('read')
