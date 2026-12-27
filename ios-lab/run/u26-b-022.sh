# QRN-1: the mushaf's page to the glass' edge, in full screen and in iPadOS 26's windows
for i in $(seq 900); do [ -e /tmp/ready-6 ] && break; sleep 1; done; [ -e /tmp/ready-6 ] || exit 1
bash "$TOOLS/go.sh" pad -i first glass
bash "$TOOLS/windowed.sh" on
bash "$TOOLS/go.sh" pad glass
bash "$TOOLS/windowed.sh" off
