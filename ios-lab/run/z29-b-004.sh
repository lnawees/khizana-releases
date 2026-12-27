# the openings and the ways back once more
for i in $(seq 3000); do [ -e /tmp/ready-4 ] && break; sleep 1; done; [ -e /tmp/ready-4 ] || exit 1
PLACES="quran quranagain whole qtopen read" bash "$TOOLS/go.sh" pad -i leaves finger
uptime
