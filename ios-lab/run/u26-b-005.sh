# the iPad with PR 399: when the rows come (against u26/b-001), a PDF written on beside the text, the pinches
for i in $(seq 900); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" pad -i shift beside pinches start dblmac
