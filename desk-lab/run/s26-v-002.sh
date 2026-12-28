# the old walk, wholly ended this time
ps -axo pid,etime,command | grep -v grep | grep "bin/t-001\|bin/b-002\|xcodebuild\|rustc\|swift-frontend" | cut -c1-170 | head -20
pkill -f "bin/t-001"; sleep 1; pkill -INT -f recordVideo; uptime; ps -Ao pcpu,etime,comm -r | head -14; tail -c 600 /tmp/b.log 2>/dev/null; ls -t "$KZ/app/src-tauri/target"/*/release/deps 2>/dev/null | head -3; df -h / | tail -1; vm_stat | head -8
