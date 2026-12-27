# (the iPhone's walk with the program before this one is let go: the last commit's walks wait for it)
ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-00[456]' | grep -v grep | cut -c1-170
for p in $(ps ax -o pid,command | grep -E 'v27-b-004|b-004' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
for p in $(ps ax -o pid,command | grep -E 'go\.(sh|mjs)' | grep -v grep | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 2; echo "after:"; ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-00[456]' | grep -v grep | cut -c1-170; uptime
