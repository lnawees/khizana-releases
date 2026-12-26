# iOS 26.5 on the iPhone with PR 400: a book come back to
for i in $(seq 700); do [ -e /tmp/ready-3 ] && break; sleep 3; done; [ -e /tmp/ready-3 ] || exit 1
bash "$TOOLS/go.sh" phone -i comeback
SEED=83 COUNT=160 bash "$TOOLS/go.sh" phone monkey
