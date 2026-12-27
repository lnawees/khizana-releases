# an iPhone with iOS 27.2 and PR 400: its first start, home, a book come back to, the reader, the sheets
bash "$TOOLS/boot.sh" phone "iPhone 17" 27.2
for i in $(seq 700); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" phone -i first home comeback
bash "$TOOLS/go.sh" phone reader sheets
