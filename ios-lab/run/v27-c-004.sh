# (the walks wait for a look at what the newest iPadOS tells as it is turned: lists went to their beginning)
for p in $(ps ax -o pid,command | grep -E 'b-005|b-006' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
for p in $(ps ax -o pid,command | grep -E 'go\.(sh|mjs)' | grep -v grep | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 1; ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-00[56]' | grep -v grep | cut -c1-170; uptime
