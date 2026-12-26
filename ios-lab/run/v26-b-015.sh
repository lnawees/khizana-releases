# PERF-4: «الكتب» timed with its first books first, then every screen, on an iPad; then on an iPhone
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
export ONLY='«الكتب»|«النوافذ»|«كتبي»'
bash "$TOOLS/go.sh" pad -i first frames
unset ONLY
bash "$TOOLS/go.sh" pad glass
touch /tmp/pad-timed
