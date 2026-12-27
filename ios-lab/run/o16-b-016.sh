# the last commit on the oldest iPadOS: lists that stay, a book beside its PDF
for i in $(seq 1500); do [ -e /tmp/ready-10 ] && break; sleep 1; done; [ -e /tmp/ready-10 ] || exit 1
bash "$TOOLS/go.sh" pad -i first liststay placebeside
bash "$TOOLS/go.sh" pad reader wins home
SEED=923 COUNT=90 bash "$TOOLS/go.sh" pad monkey
