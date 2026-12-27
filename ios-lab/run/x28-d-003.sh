# what the iPhone's Mac is busy with, and which film recorders still stand
uptime; ps -Ao pcpu,pid,etime,comm -r | head -14; echo; pgrep -fl "recordVideo|avconvert" | head; ls -la /tmp/lab/out/b-007/ | head -20
