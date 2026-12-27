# the last commit on an iPad: lists that stay, a book beside its PDF, the home page
for i in $(seq 3000); do [ -e /tmp/ready-3 ] && break; sleep 1; done; [ -e /tmp/ready-3 ] || exit 1
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/go.sh" pad -i first liststay placebeside
bash "$TOOLS/go.sh" pad reader wins
SEED=921 COUNT=90 bash "$TOOLS/go.sh" pad monkey
uptime
