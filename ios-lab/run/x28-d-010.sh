# the walk that waits for a commit the branch has left behind is ended
pkill -f "a-014"; sleep 1; ps -axo pid,etime,command | grep "a-01" | grep -v grep | cut -c1-120
