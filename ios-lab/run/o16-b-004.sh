# that app on iPadOS 16.4: a long list left for a window with a box, the drawn covers' words by a worker, the lists, the covers thrown
for i in $(seq 1400); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i ghost wordsame longs pdf
uptime
