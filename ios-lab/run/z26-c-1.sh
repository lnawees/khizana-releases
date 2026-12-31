# where does the other lane stand
date -u +%H:%M:%S; uptime
ps -Ao pid,ppid,etime,pcpu,command -r | cut -c1-150 | head -14
echo ---; ps -Ao pid,etime,pcpu,command | grep -E "machost|devserver|screencapture|swiftc|cargo|bash .*run.sh|mac.sh" | grep -v grep | cut -c1-160
screencapture -x "$OUT/now.jpg" -t jpg; ls -la /tmp/mac-new 2>/dev/null
W=$(ps -Ao pid,pcpu,comm -r | grep -i "WebKit.WebContent" | head -1 | awk '{print $1}'); echo "web content $W"
[ -n "$W" ] && sample "$W" 3 -file "$OUT/web.txt" > /dev/null 2>&1; head -c 60000 "$OUT/web.txt" > "$OUT/web-head.txt"; rm -f "$OUT/web.txt"
tail -n 5 /tmp/devserver.log | cut -c1-300
