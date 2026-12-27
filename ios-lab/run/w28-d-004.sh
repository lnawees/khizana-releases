# is the walk on iPadOS 26.5 alive?
date; uptime; ps -Ao pid,pcpu,etime,command -r | head -14 | cut -c1-170; ls -la /tmp/lab/out/a-016 | tail -5; tail -5 /tmp/lab/out/a-016/log.txt | cut -c1-300; ps -Ao pid,etime,command | grep -E "go.sh|walk|node|simctl|xcodebuild" | grep -v grep | cut -c1-200 | head -20
