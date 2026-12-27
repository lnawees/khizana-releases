# PERF-4 with the pages that come at once: every screen, frame by frame; what closes; the clock in a window of its own
for i in $(seq 900); do [ -e /tmp/ready-5 ] && break; sleep 2; done; [ -e /tmp/ready-5 ] || exit 1
bash "$TOOLS/go.sh" pad -i first frames
bash "$TOOLS/go.sh" pad homecost2 closecost2
bash "$TOOLS/windowed.sh" on
bash "$TOOLS/go.sh" pad clock
bash "$TOOLS/windowed.sh" off
