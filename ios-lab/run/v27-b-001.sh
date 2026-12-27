# an iPad on its side with a PDF beside the text, then every screen once more
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first placebeside
WIDE=1 ROUNDS=4 bash "$TOOLS/go.sh" pad pdfstay
bash "$TOOLS/go.sh" pad home reader wins pdf
SEED=901 COUNT=140 bash "$TOOLS/go.sh" pad monkey
uptime
