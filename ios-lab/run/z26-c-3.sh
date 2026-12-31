# is the Mac's recorder still at it? One that has been going for more than 100 s is ended
date -u +%H:%M:%S; ps -axo pid,etime,command | grep -E "screencapture|machost|avconvert" | grep -v grep | cut -c1-140; ls -la /tmp/mac-new
for i in 1 2 3 4 5 6; do
  for p in $(ps -axo pid,etime,command | grep "screencapture -x -v" | grep -v grep | awk '{split($2,t,":"); if (t[1]*60+t[2] > 100) print $1}'); do echo "$(date -u +%H:%M:%S) ends $p"; kill -INT $p; done
  sleep 20
done
ps -axo pid,etime,command | grep -E "screencapture|machost|avconvert" | grep -v grep | cut -c1-140; ls -la /tmp/mac-new
