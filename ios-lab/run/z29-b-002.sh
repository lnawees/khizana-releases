# the fingers in the copy Ali has, then all of it in the new one
bash "$TOOLS/go.sh" pad finger
for i in $(seq 3000); do [ -e /tmp/ready-2 ] && break; sleep 1; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" pad -i leaves finger
uptime
