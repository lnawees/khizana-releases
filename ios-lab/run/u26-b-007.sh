# iPadOS 26.5 with PR 400: a book come back to, and buttons at random
for i in $(seq 700); do [ -e /tmp/ready-3 ] && break; sleep 3; done; [ -e /tmp/ready-3 ] || exit 1
bash "$TOOLS/go.sh" pad -i comeback
SEED=82 COUNT=160 bash "$TOOLS/go.sh" pad monkey
