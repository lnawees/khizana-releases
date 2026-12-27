# (first a film of a verse held by a trembling finger; the walk after it)
pkill -f /tmp/lab/bin/b-001; pkill -f tools/go.mjs; sleep 1
for i in $(seq 100); do [ -s /tmp/app.path ] && break; sleep 3; done; cat /tmp/app.path
bash "$TOOLS/go.sh" pad -i filmheld
