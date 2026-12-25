# Drives the app in the emulator by the words on its screen: install, open, download a bundle of books, show the notice.
import os, re, subprocess, time, xml.etree.ElementTree as ET
OUT = os.environ.get('OUT', 'film-out'); PKG = 'org.khizanalibrary.app'
os.makedirs(OUT, exist_ok=True)

def sh(*a, t=60):
    try: return subprocess.run(['adb', *a], capture_output=True, timeout=t).stdout
    except subprocess.TimeoutExpired: return b''

n = 0
def shot(name):
    global n; n += 1
    open(f'{OUT}/{n:02d}-{name}.png', 'wb').write(sh('exec-out', 'screencap', '-p'))

def tree(save=None):
    for _ in range(4):
        sh('shell', 'uiautomator', 'dump', '/sdcard/u.xml')
        x = sh('exec-out', 'cat', '/sdcard/u.xml')
        try:
            r = ET.fromstring(x)
            if save: open(f'{OUT}/{save}.xml', 'wb').write(x)
            return r
        except ET.ParseError: time.sleep(1)
    return None

def boxes(words, exact=False):
    r, got = tree(), []
    if r is None: return got
    if words != ['Wait'] and any("isn't responding" in (e.get('text') or '') for e in r.iter('node')):
        tap(['Wait'], 1, exact=True); time.sleep(2); r = tree()
        if r is None: return got
    for e in r.iter('node'):
        s = (e.get('text') or '') + ' ' + (e.get('content-desc') or '')
        if (s.strip() in words) if exact else any(w in s for w in words):
            m = list(map(int, re.findall(r'\d+', e.get('bounds'))))
            if m[2] > m[0] and m[3] > m[1]: got.append((s.strip(), (m[0] + m[2]) // 2, (m[1] + m[3]) // 2))
    return got

def tap(words, tries=10, exact=False, which=0):
    for _ in range(tries):
        b = boxes(words, exact)
        if b:
            b = b[which] if which < len(b) else b[-1]
            print('tap', b, flush=True); sh('shell', 'input', 'tap', str(b[1]), str(b[2])); return True
        time.sleep(2)
    print('not on the screen:', words, flush=True); return False

def alive():
    if b'device' in sh('get-state', t=10): return
    print('the emulator is gone', flush=True); raise SystemExit(1)

if os.environ.get('WEB_FLAGS'):
    # the test image lets the page's engine take flags from a file (never a phone)
    sh('shell', f"echo '_ {os.environ['WEB_FLAGS']}' > /data/local/tmp/webview-command-line")
print(sh('install', '-r', 'app.apk', t=240))
sh('shell', 'settings', 'put', 'global', 'hide_error_dialogs', '1')
sh('shell', 'settings', 'put', 'system', 'screen_off_timeout', '1800000')
print(sh('shell', 'getprop', 'ro.product.cpu.abilist'))
sh('shell', 'am', 'start', '-n', f'{PKG}/.MainActivity')
for i in range(3):
    time.sleep(8); alive()
tap(['Wait'], 2, exact=True)
# the first start asks for a name
if tap(['الاسم'], 8):
    b = boxes(['الاسم'])[0]
    sh('shell', 'input', 'tap', '540', str(b[2] + 110)); time.sleep(2)
    sh('shell', 'input', 'text', 'Reviewer'); time.sleep(1); shot('name')
    sh('shell', 'input', 'keyevent', 'KEYCODE_BACK'); time.sleep(2)
    for _ in range(4):
        if not boxes(['أهلاً بك في خزانة']): break
        tap(['متابعة'], 2, exact=True); time.sleep(3); shot('welcome')
time.sleep(4); tap(['Allow'], 6, exact=True); time.sleep(3)
tap(['تخط'], 6); time.sleep(3); tap(['Wait'], 1, exact=True)
# the list of the library's books has come: «عرض الكل» stands over its first row
for _ in range(60):
    if boxes(['عرض الكل'], exact=True): break
    time.sleep(3)
time.sleep(15); tree('home'); shot('home')
rec = subprocess.Popen(['adb', 'shell', 'screenrecord', '--bit-rate', '6000000', '--time-limit', '170', '/sdcard/raw1.mp4'])
time.sleep(4)
tap(['متون الدرس الحوزوي'], 5); time.sleep(4); shot('bundle'); tree('bundle')
tap(['نزّل الحزمة'], 5); time.sleep(6); shot('download'); tree('download')
tap(['Allow'], 1, exact=True); time.sleep(2); shot('allowed')
sh('shell', 'cmd', 'statusbar', 'expand-notifications'); time.sleep(6); shot('notice'); tree('notice')
open(f'{OUT}/services.txt', 'wb').write(sh('shell', 'dumpsys', 'activity', 'services', PKG))
sh('shell', 'cmd', 'statusbar', 'collapse'); time.sleep(3)
sh('shell', 'input', 'keyevent', 'KEYCODE_HOME'); time.sleep(4)
sh('shell', 'cmd', 'statusbar', 'expand-notifications'); time.sleep(8); shot('notice-home')
sh('shell', 'cmd', 'statusbar', 'collapse'); time.sleep(2)
sh('shell', 'am', 'start', '-n', f'{PKG}/.MainActivity'); time.sleep(8); shot('back'); tree('back')
sh('shell', 'pkill', '-INT', 'screenrecord'); time.sleep(5)
sh('pull', '/sdcard/raw1.mp4', f'{OUT}/raw1.mp4', t=120)
open(f'{OUT}/log.txt', 'wb').write(b'\n'.join(sh('logcat', '-d', '-t', '4000').splitlines()[-1500:]))
