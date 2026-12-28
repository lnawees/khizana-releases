. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# is Khizana there; what the system wrote of its end
ps ax | grep -i "[k]hizana" | cut -c1-200; ls -la ~/Library/Logs/DiagnosticReports | tail -5
F=$(ls -t ~/Library/Logs/DiagnosticReports/*hizana* 2>/dev/null | head -1); [ -n "$F" ] && python3 - "$F" <<'P'
import json, sys
t = open(sys.argv[1], encoding='utf-8').read(); h, b = t.split('\n', 1); j = json.loads(b)
print(h[:300]); print({k: j.get(k) for k in ('exception', 'termination', 'asi', 'faultingThread', 'lastExceptionBacktrace') if k != 'lastExceptionBacktrace'})
im = j.get('usedImages', [])
def show(fr): return '\n'.join('   ' + (im[f['imageIndex']].get('name', '?') if f.get('imageIndex') is not None and f['imageIndex'] < len(im) else '?') + ' ' + str(f.get('symbol', hex(f.get('imageOffset', 0)))) for f in fr[:32])
if j.get('lastExceptionBacktrace'): print('thrown at'); print(show(j['lastExceptionBacktrace']))
th = j['threads'][j.get('faultingThread', 0)]; print('the thread', th.get('name') or th.get('queue')); print(show(th['frames']))
P
log show --last 4m --style compact --predicate 'process == "Khizana" OR eventMessage CONTAINS "org.khizanalibrary.app"' 2>/dev/null | grep -iE "terminat|exit|crash|exception|kill|jetsam|assert" | tail -25 | cut -c1-300
