for i in $(seq 700); do [ -e /tmp/ready-5 ] && break; sleep 3; done; [ -e /tmp/ready-5 ] || { echo "no app"; exit 1; }
ROUNDS=3 bash "$TOOLS/go.sh" pad -i pdfstay pdfzoom
bash "$TOOLS/go.sh" pad fine
uptime
