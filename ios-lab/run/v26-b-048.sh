for i in $(seq 700); do [ -e /tmp/ready-10 ] && break; sleep 3; done; [ -e /tmp/ready-10 ] || { echo "no app"; exit 1; }
ROUNDS=8 bash "$TOOLS/go.sh" pad -i pdfstay
WAYS=now bash "$TOOLS/go.sh" pad pdftap
uptime
