# PERF-4 and the icons with build 3's code, the clock's line too
for i in $(seq 900); do [ -e /tmp/ready-4 ] && break; sleep 3; done; [ -e /tmp/ready-4 ] || exit 1
bash "$TOOLS/go.sh" pad -i first closing clock
