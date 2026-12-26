uptime; memory_pressure | tail -2
ps -Aro %cpu,%mem,etime,comm | head -10 | cut -c1-200
ps -Ao etime,command | grep -E "go.sh|go.mjs|simctl|boot.sh|run.sh" | grep -v grep | cut -c1-200
