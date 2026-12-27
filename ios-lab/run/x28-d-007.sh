# the recorder that did not hear it was to stop
ps -axo pid,ppid,etime,stat,command | grep -i recordvideo | grep -v grep | cut -c1-220
pkill -INT -f "simctl io" ; sleep 4; ps -axo pid,etime,command | grep -i recordvideo | grep -v grep | cut -c1-160; ls -la /tmp/lab/out/b-008 | tail -6
pkill -TERM -f "simctl io" ; sleep 3; ps -axo pid,etime,command | grep -i recordvideo | grep -v grep | cut -c1-160; ls -la /tmp/lab/out/b-008 | tail -6
