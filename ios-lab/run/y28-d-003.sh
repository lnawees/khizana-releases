# a-004 walks on a phone that was never started here: ended, a-005 starts it
ps ax -o pid,command | grep "[a]-004" | cut -c1-160
pkill -f "y28-a-004" ; sleep 1; pkill -f "go.mjs phone"; pkill -f "go.sh phone"; sleep 2
ps ax -o pid,command | grep "[a]-004\|[g]o.sh" | cut -c1-160; echo done
