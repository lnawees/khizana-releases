# Published Khizana (Windows): what happens when another program holds the library's file for a moment, just as Khizana starts
# again (an update, a restart)? And does Windows' own antivirus do that by itself? Published installers only; a library made here.
import ctypes, os, sqlite3, subprocess, sys, time, pathlib
from ctypes import wintypes
OLD, NEW = sys.argv[1], sys.argv[2]
DATA = pathlib.Path(os.environ['APPDATA']) / 'Khizana'
DB = DATA / 'library.sqlite'
EXE = pathlib.Path(os.environ['LOCALAPPDATA']) / 'Khizana' / 'Khizana.exe'
k32 = ctypes.WinDLL('kernel32', use_last_error=True)
k32.CreateFileW.restype = wintypes.HANDLE
k32.CreateFileW.argtypes = [wintypes.LPCWSTR, wintypes.DWORD, wintypes.DWORD, ctypes.c_void_p, wintypes.DWORD, wintypes.DWORD, wintypes.HANDLE]
k32.CloseHandle.argtypes = [wintypes.HANDLE]
BAD = wintypes.HANDLE(-1).value
def take(path, share):
    h = k32.CreateFileW(str(path), 0x80000000, share, None, 3, 0, None)
    return (None, ctypes.get_last_error()) if h == BAD else (h, 0)
def state():
    """open: Khizana has the library open · closed: it runs without it · gone: it does not run"""
    if 'Khizana.exe' not in subprocess.run(['tasklist', '/FI', 'IMAGENAME eq Khizana.exe'], capture_output=True, text=True).stdout: return 'gone'
    h, e = take(DB, 0)
    if h: k32.CloseHandle(h); return 'closed'
    return 'open' if e == 32 else f'error {e}'
def say(*a): print(*a, flush=True)
def kill():
    subprocess.run(['taskkill', '/IM', 'Khizana.exe', '/T', '/F'], capture_output=True)
def start(): subprocess.Popen([str(EXE)])
def install(setup, *args):
    subprocess.run([setup, *args], timeout=400)
def settle(s=25):
    time.sleep(s); return state()

if len(sys.argv) > 3 and sys.argv[3] == 'hold':   # the other program: takes the file as soon as it is free, shares reading only
    path, secs = sys.argv[4], float(sys.argv[5])
    t0 = time.time()
    while time.time() - t0 < 120:
        h, e = take(path, 1)
        if h:
            time.sleep(secs); k32.CloseHandle(h); sys.exit(0)
        time.sleep(0.005)
    sys.exit(3)
def holder(name, secs):
    return subprocess.Popen([sys.executable, __file__, OLD, NEW, 'hold', str(DATA / name), str(secs)])

say('== 0. the version before (1.1.0), a library of its own, made large')
install(OLD, '/S'); time.sleep(5); start(); say('first start:', settle(40)); kill(); time.sleep(5)
c = sqlite3.connect(DB); c.execute('CREATE TABLE IF NOT EXISTS try_fill (b BLOB)')
GB = float(os.environ.get('FILL_GB', '1.5'))
for i in range(int(GB * 128)):
    c.execute('INSERT INTO try_fill VALUES (?)', (os.urandom(8 << 20),))
    if i % 16 == 15: c.commit()
c.commit(); c.execute('PRAGMA wal_checkpoint(TRUNCATE)'); c.close()
say('the library:', round(DB.stat().st_size / 2**30, 2), 'GB;', sorted(p.name for p in DATA.glob('*')))
subprocess.run(['powershell', '-c', 'Get-MpComputerStatus | Format-List AntivirusEnabled,RealTimeProtectionEnabled,OnAccessProtectionEnabled,BehaviorMonitorEnabled'])

say('== A. the update to 1.1.2 as the program does it, nothing else holding the file (3 times)')
start(); say('1.1.0 running:', settle())
for i in range(3):
    install(NEW, '/P', '/R', '/UPDATE'); say(f'  after the update {i + 1}:', settle())
say('== B. the same, while another program holds library.sqlite for 6 s from the moment Khizana lets it go')
p = holder('library.sqlite', 6); time.sleep(1); install(NEW, '/P', '/R', '/UPDATE'); s = settle(); say('  after the update:', s, '· the holder ended with', p.wait())
kill(); time.sleep(8); start(); say('  started again later, nothing holding:', settle())
say('== C. the same with the small file beside it (library.sqlite-shm), held for 1 s')
kill(); time.sleep(1)
say('  files now:', sorted(p.name for p in DATA.glob('library.sqlite*')))
p = holder('library.sqlite-shm', 1); time.sleep(0.5); start(); s = settle(); say('  after the start:', s, '· the holder ended with', p.wait())
kill(); time.sleep(8); start(); say('  started again later, nothing holding:', settle())

say('== D. Windows\' own antivirus watching (real-time protection on): restarts and updates, nothing else')
kill(); time.sleep(3)
r = subprocess.run(['powershell', '-c', 'Set-MpPreference -DisableRealtimeMonitoring $false -DisableBehaviorMonitoring $false -DisableIOAVProtection $false; Start-Sleep 20; Get-MpComputerStatus | Format-List AntivirusEnabled,RealTimeProtectionEnabled,OnAccessProtectionEnabled,BehaviorMonitorEnabled,AMRunningMode'], capture_output=True, text=True)
say(r.stdout.strip(), r.stderr.strip()[:400])
start(); say('  first start under it:', settle(40))
res = []
for i in range(8):
    kill(); time.sleep(0.3 if i % 2 else 1.5); start(); res.append(settle(20))
say('  8 restarts (as «حاول ثانية» does):', res)
res = []
for i in range(4):
    install(NEW, '/P', '/R', '/UPDATE'); res.append(settle(25))
say('  4 updates:', res)
# a change in the library just before the restart (what a download or a note leaves), then the restart
res = []
for i in range(4):
    kill(); time.sleep(2)
    c = sqlite3.connect(DB); c.execute('INSERT INTO try_fill VALUES (?)', (os.urandom(64 << 20),)); c.commit(); c.close()
    start(); res.append(settle(20))
say('  4 starts right after the library changed:', res)
kill()
