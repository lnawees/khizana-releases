# PERF-4: «الكتب» timed with its first books first
export ONLY='«الكتب»|«النوافذ»|«كتبي»'
for i in $(seq 600); do [ -e /tmp/ready-8 ] && break; sleep 1; done; [ -e /tmp/ready-8 ] || exit 1
bash "$TOOLS/go.sh" pad -i first frames
