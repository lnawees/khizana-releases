# the walk before this one waits for a page that is at work: ended
pkill -f bin/a-005; sleep 1; for p in $(pgrep -f "Khizana.app/Khizana") $(pgrep -f com.apple.WebKit.WebContent); do ps -o pid=,%cpu=,rss=,etime=,comm= -p $p; done; uptime; sysctl -n machdep.cpu.brand_string hw.ncpu
P=$(for p in $(pgrep -f com.apple.WebKit.WebContent); do ps -o %cpu=,pid= -p $p; done | sort -rn | head -1 | awk '{print $2}'); sample $P 3 -file /tmp/s.txt >/dev/null 2>&1; grep -vE "^\s*$" /tmp/s.txt | sed -n '1,400p' | grep -E "[0-9]+ " | awk 'length < 260' | head -70
