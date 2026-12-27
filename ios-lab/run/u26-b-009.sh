# the clock's line in every full screen of an iPad, its apps full screen, then in windows (iPadOS 26's own way)
for i in $(seq 700); do [ -e /tmp/ready-3 ] && break; sleep 3; done
bash "$TOOLS/go.sh" pad clock
bash "$TOOLS/windowed.sh" on
bash "$TOOLS/go.sh" pad clock
bash "$TOOLS/windowed.sh" off
