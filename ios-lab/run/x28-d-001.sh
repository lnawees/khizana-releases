tail -5 /tmp/build-a.txt | cut -c1-300; ls -la /tmp/ready-1 2>&1 | tail -1; uptime; ps -Ao pcpu,etime,comm -r | head -6
