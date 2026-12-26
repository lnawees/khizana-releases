# iPadOS 27.2 with every cure: a new iPad's first start, the pages as they come, the hands beside the pen again and again, the pages at rest
bash "$TOOLS/calm.sh"
bash "$TOOLS/wda.sh"; uptime
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
for i in $(seq 700); do [ -e /tmp/ready-1 ] && break; sleep 3; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first shift
ROUNDS=4 bash "$TOOLS/go.sh" pad beside
bash "$TOOLS/go.sh" pad idle start pdfwrite
