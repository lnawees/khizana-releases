# an iPad, when the iPhone's walk is over
for i in $(seq 900); do [ -f /tmp/lab/out/home-3/exit.txt ] && break; sleep 4; done
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 5
bash "$TOOLS/boot.sh" pad "iPad (A16)" || bash "$TOOLS/boot.sh" pad "iPad Pro 11-inch (M5)" || bash "$TOOLS/boot.sh" pad "iPad (10th generation)"
bash "$TOOLS/go.sh" pad -i seed
bash "$TOOLS/icons.sh" pad "adiya:medium read:medium pins:medium search:medium adiya:small read:small app|adiya:large pins:large"
bash "$TOOLS/go.sh" pad pages press
