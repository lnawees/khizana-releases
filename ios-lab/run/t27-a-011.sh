# iPadOS 27.2 with the build that is to be merged
for i in $(seq 700); do [ -e /tmp/ready-1 ] && break; sleep 3; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i shift dbl beside pdfwrite after quick
