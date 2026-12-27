#!/bin/bash
# Where the time goes from the tap on the icon to the page's first drawing: the app's own process sampled from its birth, and the
# system's log of it.   born.sh pad|phone [times]
u=$(cat /tmp/$1.udid); app=org.khizanalibrary.app
now() { python3 -c 'import time; print(f"{time.time():.3f}")'; }
for i in $(seq ${2:-2}); do
  xcrun simctl terminate "$u" $app 2>/dev/null; sleep 2.5
  rm -f /tmp/born.txt; (sample Khizana 9 1 -wait -mayDie -file /tmp/born.txt > /tmp/born.err 2>&1 &)
  sleep 1; S=$(date "+%Y-%m-%d %H:%M:%S"); T=$(now)
  xcrun simctl launch "$u" $app; echo "launched $(python3 -c "print(round($(now)-$T,2))") s, asked at $(date -r ${T%.*} +%H:%M:%S).${T#*.}"
  sleep 14
  xcrun simctl spawn "$u" log show --start "$S" --style compact --info --predicate 'process == "Khizana" OR process BEGINSWITH "com.apple.WebKit"' 2>/dev/null > /tmp/born.log
  echo "-- the log: $(wc -l < /tmp/born.log) lines; the first of each process, and every wait over 0.15 s in the app's"
  python3 - <<'P'
import re
last=None; seen=set(); n=0
for l in open('/tmp/born.log', errors='replace'):
    m=re.match(r'\S+ (\d+):(\d+):(\d+\.\d+) (\S+)\s+(\S+?)\[(\d+):(\w+)\]\s*(.*)', l)
    if not m: continue
    t=int(m[1])*3600+int(m[2])*60+float(m[3]); who=m[5]+m[6]; what=m[8][:170]
    if who not in seen: seen.add(who); print(f'  {m[1]}:{m[2]}:{m[3]} FIRST of {who}: {what}')
    if m[5].startswith('Khizana'):
        if last and t-last[0]>0.15 and n<40: n+=1; print(f'  {m[1]}:{m[2]}:{m[3]} after {t-last[0]:.2f} s [{last[1][:90]}] -> {what[:110]}')
        last=(t,what)
P
  grep -aE "didFinishNavigation|didCommit|didStartProvisional|didReceiveServerRedirect|didFirstVisuallyNonEmpty|ProcessLaunch|didFinishLaunching|loadRequest" /tmp/born.log | cut -c1-230 | head -14
  echo "-- the app's main thread, sampled ($(cat /tmp/born.err | tail -1 | cut -c1-120))"
  awk '/Thread_.*[Mm]ain/{p=1} /^    [0-9]+ Thread_/{if(p&&!/[Mm]ain/)exit} p' /tmp/born.txt | cut -c1-190 | head -${LINES_MAX:-90}
done
