# TestFlight's build 7 on the newest iPadOS
for i in $(seq 1800); do [ -e /tmp/ready-2 ] && break; sleep 1; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay placebeside
bash "$TOOLS/go.sh" pad reader wins home pdf
uptime
