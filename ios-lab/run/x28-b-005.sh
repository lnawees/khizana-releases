# … walked: the keyboard pulled down by a finger (filmed), a long note's end, the notebook; then books, every box one types in, the system's menu
for i in $(seq 3000); do [ -e /tmp/ready-2 ] && break; sleep 1; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" phone -i pull noteend
bash "$TOOLS/go.sh" phone notebook
bash "$TOOLS/go.sh" phone home reader boxes notemenu
uptime
