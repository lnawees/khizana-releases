# the iPhone with PR 399: when the rows come (against u26/d-001), the pinches again, two quick taps by the Mac's mouse
for i in $(seq 900); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" phone -i shift pinches start dblmac
