# the last commit (with the Mac's work in it) on an iPad: a PDF beside the text and larger letters, every screen, then playing at random
for i in $(seq 3000); do [ -e /tmp/ready-2 ] && break; sleep 1; done; [ -e /tmp/ready-2 ] || exit 1
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/go.sh" pad -i first placebeside
WIDE=1 ROUNDS=4 bash "$TOOLS/go.sh" pad pdfstay
bash "$TOOLS/go.sh" pad home reader wins pdf
SEED=911 COUNT=140 bash "$TOOLS/go.sh" pad monkey
uptime
