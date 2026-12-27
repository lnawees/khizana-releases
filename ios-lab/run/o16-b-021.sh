# lists turned, on the oldest iPadOS, with the new commit; then what waits
for i in $(seq 1800); do [ -e /tmp/ready-12 ] && break; sleep 1; done; [ -e /tmp/ready-12 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay
LISTS='as covers,settings' bash "$TOOLS/go.sh" pad turnevents
bash "$TOOLS/go.sh" pad liststay scrollmark
uptime
