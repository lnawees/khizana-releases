# iPadOS 27.2, the app as it is to be merged: the pages as they come (twice: what a page remembers), its start, the same pinch again and again
for i in $(seq 700); do [ -e /tmp/ready-3 ] && break; sleep 3; done; [ -e /tmp/ready-3 ] || exit 1
bash "$TOOLS/go.sh" pad -i shift start pinches
bash "$TOOLS/go.sh" pad shift
