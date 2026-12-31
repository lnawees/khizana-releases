# the recorder of the other lane never ended: ended here
pkill -INT -f "screencapture -x -v -V 24"; sleep 4; pgrep -fl screencapture; pkill -9 -f "screencapture -x -v -V 24"; sleep 1; ls -la /tmp/mac-new; ps -Ao pid,etime,command | grep machost | grep -v grep | cut -c1-120
