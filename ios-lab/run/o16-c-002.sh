# (what follows waits for a look at what the system tells as the iPad is turned)
for p in $(ps ax -o pid,command | grep -E 'o16-b-01[67]|b-01[67]' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
for p in $(ps ax -o pid,command | grep -E 'go\.(sh|mjs)' | grep -v grep | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 1; echo "after:"; ps ax -o pid,ppid,etime,command | grep -E 'go\.(sh|mjs)|-b-01[67]' | grep -v grep | cut -c1-170; uptime
