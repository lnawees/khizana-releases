pkill -f bin/h-004; sleep 1; pkill -x Khizana; uptime; ps ax -o pid,etime,command | grep -iE "[o]penAndSave|[K]hizana.app" | cut -c1-200
