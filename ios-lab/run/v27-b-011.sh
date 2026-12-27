# lists turned, on the newest iPadOS, with the new commit
for i in $(seq 1800); do [ -e /tmp/ready-5 ] && break; sleep 1; done; [ -e /tmp/ready-5 ] || exit 1
bash "$TOOLS/go.sh" pad -i liststay
LISTS='as covers,as a list' bash "$TOOLS/go.sh" pad turnevents
bash "$TOOLS/go.sh" pad liststay scrollmark
uptime
