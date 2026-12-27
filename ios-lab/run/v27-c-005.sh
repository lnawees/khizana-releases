for i in 1 2 3 4 5 6; do
  for p in $(ps ax -o pid,command | grep -E 'b-006' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
  sleep 1
done
ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-00[5-7]' | grep -v grep | cut -c1-170; xcrun simctl list devices booted; uptime
