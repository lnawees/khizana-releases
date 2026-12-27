# (what the newest iPadOS tells of a long list as it is turned comes first)
for p in $(ps ax -o pid,command | grep -E 'b-008|b-009' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
for p in $(ps ax -o pid,command | grep -E 'go\.(sh|mjs)' | grep -v grep | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 1; ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-0[01][0-9]' | grep -v grep | cut -c1-170; uptime
