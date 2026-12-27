pkill -f bin/a-003; for i in 1 2 3 4 5 6; do sleep 4; pkill -f bin/a-004 && break; done; true
