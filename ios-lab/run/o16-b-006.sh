for i in $(seq 900); do [ -e /tmp/ready-4 ] && break; sleep 3; done; [ -e /tmp/ready-4 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i pdfzoom
bash "$TOOLS/go.sh" pad fine
uptime
