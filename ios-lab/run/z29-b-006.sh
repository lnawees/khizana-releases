# the ways back once more
for i in $(seq 3000); do [ -e /tmp/ready-6 ] && break; sleep 1; done; [ -e /tmp/ready-6 ] || exit 1
PLACES="quran quranagain whole qtopen" bash "$TOOLS/go.sh" pad -i leaves
uptime
