for i in $(seq 700); do [ -e /tmp/ready-6 ] && break; sleep 3; done; [ -e /tmp/ready-6 ] || { echo "no app"; exit 1; }
WAYS=now bash "$TOOLS/go.sh" pad -i pdftap
ROUNDS=3 bash "$TOOLS/go.sh" pad pdfstay
bash "$TOOLS/go.sh" pad fine
uptime
