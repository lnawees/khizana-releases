for i in $(seq 700); do [ -e /tmp/ready-7 ] && break; sleep 3; done; [ -e /tmp/ready-7 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i first home reader sheets glass wins ghost pdf mushaf tools
ROUNDS=3 bash "$TOOLS/go.sh" pad pdfstay
uptime
