# what the iPhone's simulator is waiting for
date -u; uptime
xcrun simctl list devices 2>&1 | grep -v "^--\|unavailable\|^==" | grep -i "boot\|shutting" | head
ps -axo pid,etime,command | grep -E "simctl|boot.sh|bootstatus|launchd_sim" | grep -v grep | cut -c1-200 | head -20
tail -5 /tmp/lab/out/b-008/log.txt 2>/dev/null
