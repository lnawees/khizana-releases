# both again once the app is built (this Mac was too busy with it to start a simulator), the iPad first, and the walk on each
for i in $(seq 420); do [ -f /tmp/ready ] && break; sleep 6; done; [ -f /tmp/ready ] || { echo "no app"; exit 1; }
for i in $(seq 40); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 14 ] && break; sleep 6; done; uptime
rm -f /tmp/pad-up /tmp/phone-up
one() { k=$1; shift; for n in "$@"; do for t in 1 2; do bash "$TOOLS/boot.sh" $k "$n"; curl -s -m 5 -o /dev/null http://127.0.0.1:$([ $k = pad ] && echo 8101 || echo 8100)/status && { bash "$TOOLS/go.sh" $k -i notemarks; return; }; done; done; }
one pad "iPad (A16)" "iPad Air 11-inch (M3)"
one phone "iPhone 17" "iPhone 16"
