# the last commit on the oldest iPadOS: larger letters keep the words being read (RDR-11)
for i in $(seq 1500); do [ -e /tmp/ready-9 ] && break; sleep 1; done; [ -e /tmp/ready-9 ] || exit 1
bash "$TOOLS/go.sh" pad -i first placebeside
bash "$TOOLS/go.sh" pad reader wins
SEED=913 COUNT=110 bash "$TOOLS/go.sh" pad monkey
uptime
