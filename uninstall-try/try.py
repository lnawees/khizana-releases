# Published Khizana (Windows): is the reader's library still there after uninstalling, and does it open after installing again?
import os, sqlite3, subprocess, sys, time, glob, pathlib
SETUP = sys.argv[1]
APPD, LOCAL = os.environ['APPDATA'], os.environ['LOCALAPPDATA']
DATA = pathlib.Path(APPD) / 'Khizana'
DB = DATA / 'library.sqlite'
INST = pathlib.Path(LOCAL) / 'Khizana'
EXE = INST / 'Khizana.exe'
IDS = [pathlib.Path(APPD) / 'org.khizanalibrary.app', pathlib.Path(LOCAL) / 'org.khizanalibrary.app']
bad = 0
def say(ok, what):
    global bad
    bad += (not ok)
    print(('ok   ' if ok else 'FAIL ') + what, flush=True)
def install():
    subprocess.run([SETUP, '/S'], check=True, timeout=300)
    for _ in range(60):
        if EXE.exists(): return
        time.sleep(1)
    print('installed files:', glob.glob(str(INST / '*')))
def run(seconds=40):
    p = subprocess.Popen([str(EXE)])
    time.sleep(seconds)
    alive = p.poll() is None
    subprocess.run(['taskkill', '/PID', str(p.pid), '/T', '/F'], capture_output=True)
    time.sleep(3)
    return alive
def uninstall(*more):
    subprocess.run([str(INST / 'uninstall.exe'), '/S', *more], check=True, timeout=300)
    for _ in range(90):
        if not EXE.exists(): break
        time.sleep(1)
    time.sleep(4)
    say(not EXE.exists(), 'the program is gone')
def mark(v):
    c = sqlite3.connect(DB); c.execute("INSERT OR REPLACE INTO meta(key, value) VALUES ('try-mark', ?)", (v,)); c.commit(); c.close()
def marked():
    c = sqlite3.connect(DB); r = c.execute("SELECT value FROM meta WHERE key='try-mark'").fetchone(); c.close(); return r and r[0]
def folders(): return [p.name + ('' if p.exists() else ' (none)') + ' @' + p.parent.name for p in IDS]

print('== 1. install, open, mark the library'); install()
say(run(), 'runs'); say(DB.exists(), f'the library is in {DB}'); mark('one'); print(folders())
print('== 2. uninstall as usual'); uninstall()
say(DB.exists() and marked() == 'one', 'the library stayed, with its mark'); print(folders())
print('== 3. install again and open'); install(); say(run(), 'runs'); say(marked() == 'one', 'the same library is used again'); print(folders())
print('== 4. uninstall with «delete the application data»'); uninstall('/DELETEAPPDATA'); print(folders())
say(not any(p.exists() for p in IDS), 'the box took effect (the folders named after the identifier are gone)')
say(DB.exists() and marked() == 'one', 'the library stayed all the same')
print('left in the folder:', sorted(p.name for p in DATA.glob('*')) if DATA.exists() else 'nothing')
print('== 5. install again and open'); install(); say(run(), 'runs'); say(marked() == 'one', 'the same library is used again')
sys.exit(bad > 0)
