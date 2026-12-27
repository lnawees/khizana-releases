# how what closes goes, frame by frame, in the real WebKit (PERF-4), and the clock's line in every full screen, its apps in windows too
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 900); do [ -e /tmp/ready-1 ] && break; sleep 3; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first closing clock
bash "$TOOLS/windowed.sh" on
bash "$TOOLS/go.sh" pad clock
bash "$TOOLS/windowed.sh" off
