# … walked: pages opened, gone back from and begun anew (filmed), the main pages, a book, every box, the notes' menu, a random finger
for i in $(seq 3000); do [ -e /tmp/ready-4 ] && break; sleep 1; done; [ -e /tmp/ready-4 ] || exit 1
NOFILM=1 bash "$TOOLS/go.sh" phone -i opening home reader
bash "$TOOLS/go.sh" phone boxes wins
SEED=71 bash "$TOOLS/go.sh" phone monkey
uptime
