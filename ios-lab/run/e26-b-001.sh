# the clock's line in every full screen of an iPad (Intel): its apps full screen, then in windows (iPadOS 26's own way)
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 900); do [ -e /tmp/ready-1 ] && break; sleep 3; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first clock
bash "$TOOLS/windowed.sh" on
bash "$TOOLS/go.sh" pad clock
bash "$TOOLS/windowed.sh" off
