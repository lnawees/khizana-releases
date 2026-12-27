# the notebook written by a finger on an iPhone
for i in $(seq 600); do [ -e /tmp/ready-19 ] && break; sleep 1; done; [ -e /tmp/ready-19 ] || exit 1
bash "$TOOLS/go.sh" phone -i notebook
uptime
