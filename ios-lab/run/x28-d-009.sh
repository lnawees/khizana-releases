# the stuck walk (its iPad is shut down) is ended, for the next one to begin
pkill -f "go.mjs pad" ; pkill -f "x28-a-013"; pkill -f "a-013" ; sleep 2; ps -axo pid,etime,command | grep -i "go\.\(sh\|mjs\)" | grep -v grep | cut -c1-160
