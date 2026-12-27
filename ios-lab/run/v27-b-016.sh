# TestFlight's build 8 on an iPhone with the newest iOS: every box with its keyboard, then the lists and the reader
for i in $(seq 1800); do [ -e /tmp/ready-8 ] && break; sleep 1; done; [ -e /tmp/ready-8 ] || exit 1
bash "$TOOLS/go.sh" phone -i tidy pressbox boxes comeback liststay
bash "$TOOLS/go.sh" phone reader wins hold press
uptime
