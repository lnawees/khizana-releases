# that app on iPadOS 16.4: a PDF of letters made bigger, and the screens main has changed
for i in $(seq 1400); do [ -e /tmp/ready-3 ] && break; sleep 3; done; [ -e /tmp/ready-3 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i fine
bash "$TOOLS/go.sh" pad first home reader sheets wins
uptime
