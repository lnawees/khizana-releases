# what Khizana wrote down when it fell on this Mac (crash.txt during a-002)
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
APP=$(cat "$DESK/app.path"); L="$BOX/Library/Application Support/Khizana"; ls -la "$L"; cat "$L/crash.txt" 2>/dev/null | head -60
ls -la ~/Library/Logs/DiagnosticReports | tail -20
for f in $(ls -t ~/Library/Logs/DiagnosticReports/*hizana* 2>/dev/null | head -4); do echo "### $f"; head -c 3000 "$f"; echo; python3 - "$f" <<'P'
import json, sys
t = open(sys.argv[1], encoding='utf8').read().split('\n', 1)
try: j = json.loads(t[1])
except Exception as e: print('not read', e); sys.exit()
print(j.get('exception'), j.get('termination'), j.get('asi'))
im = j.get('usedImages', [])
for th in j.get('threads', []):
    if th.get('triggered'):
        for fr in th.get('frames', [])[:40]: print(im[fr['imageIndex']].get('name') if fr.get('imageIndex') is not None else '', fr.get('symbol'), fr.get('imageOffset'))
P
done
ear; pkill -9 -x Khizana; sleep 1; up; sleep 3
echo 'return localStorage["khizana.usage"]' | page | python3 -c '
import json, sys
try: u = json.loads(sys.stdin.read())
except Exception as e: print("no", e); sys.exit()
for e in u.get("errors", []): print(json.dumps(e, ensure_ascii=False)[:1800])'
down
