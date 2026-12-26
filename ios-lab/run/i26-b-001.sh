# the iPad with the build that is to be merged
bash "$TOOLS/wda.sh"; xcrun simctl list devices available | grep -E "^--|iPad \(A16|iPhone 17 \(" ; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 700); do [ -e /tmp/ready-1 ] && break; sleep 5; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first shift dbl beside pdfwrite after quick dblmac
