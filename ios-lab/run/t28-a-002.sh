# iPadOS 27.2 with PR 400: a book come back to, the reader, the sheets, buttons at random
for i in $(seq 700); do [ -e /tmp/ready-2 ] && break; sleep 3; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" pad -i comeback reader sheets
SEED=81 COUNT=160 bash "$TOOLS/go.sh" pad monkey
