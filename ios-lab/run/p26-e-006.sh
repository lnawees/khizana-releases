date -u +%H:%M:%S; uptime; ps axo pid,etime,%cpu,command | /usr/bin/grep -E "node|xctest|simctl|WebDriver|go.sh" | /usr/bin/grep -v grep | cut -c1-170 | head -20
ls -la "$OUT/.." 2>/dev/null | tail -n 4
