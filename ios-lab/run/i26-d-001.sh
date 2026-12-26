# the iPhone with the build that is to be merged
for i in $(seq 700); do [ -e /tmp/ready-1 ] && break; sleep 5; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i first shift dbl pdfwrite held quick after dblmac
