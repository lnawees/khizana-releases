# the walk whose films hang is ended: the next app is built instead
pkill -f opening.mjs; for i in $(seq 12); do sleep 1; pkill -f notemenu.mjs && break; done; echo ended; cat /tmp/lab/out/b-007/*.txt 2>/dev/null | tail -5
