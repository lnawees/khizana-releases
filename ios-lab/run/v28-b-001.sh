# lists turned, on the newest iPadOS
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay
LISTS='as covers,as a list' bash "$TOOLS/go.sh" pad turnevents
bash "$TOOLS/go.sh" pad liststay scrollmark
uptime
