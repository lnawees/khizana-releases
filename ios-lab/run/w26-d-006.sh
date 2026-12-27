# (the walk with the build before the last fixes needs no end)
for i in $(seq 200); do [ -e /tmp/ready-1 ] && break; sleep 3; done
pkill -f /tmp/lab/bin/b-013; pkill -f tools/go.mjs; echo stopped
