# … walked, the iPhone started anew first (it films nothing any more): pages opened from scrolled ones (filmed), the main pages, a book
for i in $(seq 3000); do [ -e /tmp/ready-3 ] && break; sleep 1; done; [ -e /tmp/ready-3 ] || exit 1
xcrun simctl shutdown "$(cat /tmp/phone.udid)" & p=$!; for i in $(seq 45); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i opening home reader
bash "$TOOLS/go.sh" phone notemenu
touch /tmp/walked-8; uptime
