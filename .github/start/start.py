"""The public Android app started on an emulator: the version before, then the new one put over it, as a reader updates."""
import os, re, subprocess, sys, time
OUT, PKG, OLD, NEW = os.environ['OUT'], 'org.khizanalibrary.app', os.environ['OLD'], os.environ['NEW']
os.makedirs(OUT, exist_ok=True)
log = open(f'{OUT}/log.txt', 'w')
def say(*a, **k):
    print(*a, flush=True, **k); print(*a, file=log, flush=True, **k)
def adb(*a, t=120):
    r = subprocess.run(['adb', *a], capture_output=True, timeout=t); return (r.stdout + r.stderr).decode('utf-8', 'replace').strip()
def shot(n):
    d = subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True, timeout=60).stdout
    open(f'{OUT}/{n}.png', 'wb').write(d); say(n, len(d))
bad = 0
def run(name, apk, secs):
    global bad
    say(name, 'install:', adb('install', '-r', '-g', apk, t=300)[-200:])
    adb('logcat', '-c')
    adb('shell', 'monkey', '-p', PKG, '-c', 'android.intent.category.LAUNCHER', '1')
    first = None
    for i in range(secs // 10):
        time.sleep(10); pid = adb('shell', 'pidof', PKG); first = first or pid
        if i in (1, secs // 10 - 1): shot(f'{name}-{(i + 1) * 10}s')
        if not pid or pid != first: say(name, 'the program stopped or started again:', repr(first), repr(pid)); bad += 1; break
    say(name, 'version:', re.findall(r'versionName=\S+', adb('shell', 'dumpsys', 'package', PKG))[:1], 'memory:', (re.findall(r'TOTAL PSS:\s+\d+', adb('shell', 'dumpsys', 'meminfo', PKG)) or [''])[0])
    full = adb('logcat', '-d', t=60).splitlines()
    open(f'{OUT}/{name}-end.txt', 'w').write('\n'.join(l for l in full if re.search(r'khizana|chromium|DEBUG|AndroidRuntime|lowmemorykiller|am_|ActivityManager|libc  |Zygote|RustStdout|Tauri', l))[-200000:])
    f = [l for l in full if re.search(r'FATAL EXCEPTION|Fatal signal|panicked at|ANR in org\.khizana', l)]
    say(name, 'faults:', len(f), *f[:12], sep='\n  ')
    bad += len(f)
    adb('shell', 'am', 'force-stop', PKG)
run('old', 'old.apk', 60)
run('new', 'new.apk', 90)
run('again', 'new.apk', 40)
adb('uninstall', PKG)
run('fresh', 'new.apk', 60)
say('BAD' if bad else 'GOOD', bad)
