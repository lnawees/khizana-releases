# … on an iPhone: a turn frame by frame, the notebook, the keyboard pulled down by a finger (filmed)
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh" 2>&1 | tail -2; bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" phone -i first turnkeys notebook pull
uptime
