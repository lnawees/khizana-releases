# the last build before TestFlight's number 6 on the oldest iPadOS: a book with its PDF beside it keeps its place (WIN-7), the PDF, the windows, then at random
for i in $(seq 1500); do [ -e /tmp/ready-8 ] && break; sleep 1; done; [ -e /tmp/ready-8 ] || exit 1
bash "$TOOLS/go.sh" pad -i first placebeside
bash "$TOOLS/go.sh" pad reader wins pdf
SEED=903 COUNT=110 bash "$TOOLS/go.sh" pad monkey
uptime
