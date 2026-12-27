# the lists that stay, with the last commit, on the oldest iPadOS; then what waits
for i in $(seq 1500); do [ -e /tmp/ready-11 ] && break; sleep 1; done; [ -e /tmp/ready-11 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay turnevents liststay
bash "$TOOLS/go.sh" pad reader wins home
SEED=923 COUNT=90 bash "$TOOLS/go.sh" pad monkey
uptime
