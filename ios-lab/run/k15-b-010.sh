# iOS 16.4, an iPhone: every kind of line at whole sizes, then the reader and the turns
for i in $(seq 260); do [ -e /tmp/ready-10 ] && break; sleep 5; done; [ -e /tmp/ready-10 ] || exit 1
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 4
bash "$TOOLS/boot.sh" phone "Old16" 16.4
bash "$TOOLS/go.sh" phone -i whole lines kinds reader turnglide slide
