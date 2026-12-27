# all of it once more in the newer one
for i in $(seq 3000); do [ -e /tmp/ready-3 ] && break; sleep 1; done; [ -e /tmp/ready-3 ] || exit 1
PLACES="quran quranagain whole qtopen kifaya read book" bash "$TOOLS/go.sh" pad -i leaves finger
uptime
