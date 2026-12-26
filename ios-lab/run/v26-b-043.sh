# the same films in the app with the cure
for i in $(seq 700); do [ -e /tmp/ready-9 ] && break; sleep 3; done; [ -e /tmp/ready-9 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i pdfzoom
WAYS=as ZOOMS=2.2,1 bash "$TOOLS/go.sh" pad pdflayers
uptime
