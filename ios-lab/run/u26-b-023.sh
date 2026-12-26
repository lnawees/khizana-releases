# PERF-4: a book scrolled and «الكتب», before (the copy of a-006) and after (a-007)
export ONLY='«الكتب»|«النوافذ»|«كتبي»'
bash "$TOOLS/go.sh" pad frames
for i in $(seq 600); do [ -e /tmp/ready-7 ] && break; sleep 1; done; [ -e /tmp/ready-7 ] || exit 1
bash "$TOOLS/go.sh" pad -i first frames
