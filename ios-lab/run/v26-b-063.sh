for i in $(seq 700); do [ -e /tmp/ready-13 ] && break; sleep 3; done; [ -e /tmp/ready-13 ] || { echo "no app"; exit 1; }
WIDE=1 bash "$TOOLS/go.sh" pad -i pdfsmaller
ROUNDS=3 bash "$TOOLS/go.sh" pad pdfstay
