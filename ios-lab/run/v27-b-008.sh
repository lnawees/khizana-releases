# the lists that stay, with the last commit, on the newest iPadOS; then what waits
for i in $(seq 1500); do [ -e /tmp/ready-4 ] && break; sleep 1; done; [ -e /tmp/ready-4 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay turnevents
bash "$TOOLS/go.sh" pad placebeside reader wins
SEED=921 COUNT=90 bash "$TOOLS/go.sh" pad monkey
uptime
