# iPadOS 27.2 with the newest build: what a page at rest takes of the processor; the pages as they come
for i in $(seq 700); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" pad -i idle shift
