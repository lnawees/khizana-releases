# … walked with a finger: the first start, the keyboard pulled down by a finger (filmed), a long note's end, turned with its keyboard, the notebook, the system's menu
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh" 2>&1 | tail -2; bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
for i in $(seq 3000); do [ -e /tmp/ready-1 ] && break; sleep 1; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first pull noteend
bash "$TOOLS/go.sh" pad turnkeys notebook notemenu
bash "$TOOLS/go.sh" pad home reader boxes
bash "$TOOLS/go.sh" pad side boxes up
uptime
