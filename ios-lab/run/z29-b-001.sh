# … the Quran, the tool of its readings and شرح كفاية opened and left, beside a book, filmed
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh" 2>&1 | tail -2; bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first home
bash "$TOOLS/go.sh" pad reader leaves
uptime
