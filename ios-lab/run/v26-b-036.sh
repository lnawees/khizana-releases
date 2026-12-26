# that app: a PDF of letters made bigger, then a scan's PDF, writing on one, and the screens main has changed
for i in $(seq 700); do [ -e /tmp/ready-8 ] && break; sleep 3; done; [ -e /tmp/ready-8 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i fine
bash "$TOOLS/go.sh" pad pdf pdfwrite
bash "$TOOLS/go.sh" pad home wins reader tools
uptime
