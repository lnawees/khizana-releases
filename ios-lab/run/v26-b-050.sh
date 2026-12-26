for i in $(seq 700); do [ -e /tmp/ready-11 ] && break; sleep 3; done; [ -e /tmp/ready-11 ] || { echo "no app"; exit 1; }
WAYS=now bash "$TOOLS/go.sh" pad -i pdftap
ROUNDS=4 bash "$TOOLS/go.sh" pad pdfstay pdfzoom
bash "$TOOLS/go.sh" pad fine pdfwrite
uptime
