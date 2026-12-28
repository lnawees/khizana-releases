# did Khizana fall, and where
pgrep -lx Khizana; ls -la ~/Library/Logs/DiagnosticReports /Library/Logs/DiagnosticReports 2>/dev/null | tail -12
f=$(ls -t ~/Library/Logs/DiagnosticReports/*hizana* 2>/dev/null | head -1); [ -n "$f" ] && python3 - "$f" <<'P'
import json, sys
t = open(sys.argv[1]).read(); h, b = t.split('\n', 1); j = json.loads(b)
print({k: j.get(k) for k in ('captureTime', 'procLaunch', 'exception', 'termination', 'asi', 'lastExceptionBacktrace') if k != 'lastExceptionBacktrace'})
im = j.get('usedImages', [])
def show(fr): 
    for x in fr[:26]: print('  ', im[x['imageIndex']].get('name') if x.get('imageIndex') is not None and x['imageIndex'] < len(im) else '?', x.get('symbol'), x.get('symbolLocation'))
if j.get('lastExceptionBacktrace'): print('exception:'); show(j['lastExceptionBacktrace'])
for t in j.get('threads', []):
    if t.get('triggered'): print('thread', t.get('name') or t.get('queue')); show(t['frames'])
P
log show --last 12m --style compact --predicate 'process == "Khizana" AND eventMessage CONTAINS[c] "panel"' 2>/dev/null | tail -8 | cut -c1-260
tail -5 "$DESK/ear.log" | cut -c1-300
