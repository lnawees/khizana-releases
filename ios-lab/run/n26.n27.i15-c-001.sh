# the walk of the new notes on the iPad, as soon as the app and the iPad are there
for i in $(seq 420); do [ -f /tmp/ready ] && [ -f /tmp/pad-up ] && break; sleep 6; done
[ -f /tmp/ready ] && [ -f /tmp/pad-up ] || { echo "no app or no iPad"; ls /tmp/ready /tmp/pad-up; exit 1; }
bash "$TOOLS/go.sh" pad -i ipadnotes
