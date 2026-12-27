# … walked: pages opened from scrolled ones (filmed), the main pages, a book
for i in $(seq 3000); do [ -e /tmp/ready-3 ] && break; sleep 1; done; [ -e /tmp/ready-3 ] || exit 1
bash "$TOOLS/go.sh" phone -i opening home reader
uptime
