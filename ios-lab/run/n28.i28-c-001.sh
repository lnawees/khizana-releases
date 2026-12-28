# the walk of the notes' second round, on the iPad, then on the iPhone
for i in $(seq 420); do [ -f /tmp/ready ] && [ -f /tmp/pad-up ] && break; sleep 6; done
[ -f /tmp/ready ] && [ -f /tmp/pad-up ] || { echo "no app or no iPad"; ls /tmp/ready /tmp/pad-up; exit 1; }
bash "$TOOLS/go.sh" pad -i notemarks
for i in $(seq 60); do [ -f /tmp/phone-up ] && break; sleep 6; done
bash "$TOOLS/go.sh" phone -i notemarks
