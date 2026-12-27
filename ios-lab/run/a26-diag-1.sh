# Why the widgets of shell-1 stood empty: what ended, and what the system says of them
uptime; vm_stat | head -4; ls -t ~/Library/Logs/DiagnosticReports | head -12
for f in $(ls -t ~/Library/Logs/DiagnosticReports/*Khizana* 2>/dev/null | head -2); do echo "== $f"; grep -E '"(type|signal|indicator|namespace|reason|asi)"' "$f" | head -8; python3 - "$f" <<'P'
import json,sys
t=open(sys.argv[1]).read().split('\n',1)[1]; d=json.loads(t); print(d.get('exception'), d.get('termination'), d.get('asi'))
x=d['threads'][d.get('faultingThread',0)]
for fr in x['frames'][:18]: print(d['usedImages'][fr['imageIndex']].get('name'), fr.get('symbol'), fr.get('symbolLocation'))
P
done
U=$(cat /tmp/pad.udid); ps ax | grep -E "KhizanaWidgets|chronod" | grep -v grep | cut -c1-220
timeout 50 xcrun simctl spawn $U log show --last 5m --style compact --predicate 'process == "KhizanaWidgets" OR (process == "chronod" AND eventMessage CONTAINS "khizana")' > /tmp/diag.txt; wc -l /tmp/diag.txt
grep -vE "CFNetwork|boringssl|nw_" /tmp/diag.txt | cut -c1-330 | awk '!s[substr($0,60,120)]++' | tail -90
