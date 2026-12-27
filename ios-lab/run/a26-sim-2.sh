# WID-6: the one press left on the iPhone (the page had not answered in time on a busy Mac)
for i in $(seq 1100); do [ -f /tmp/lab/out/desk-3/exit.txt ] && break; sleep 3; done
bash "$TOOLS/boot.sh" phone "iPhone 17"; ONLY="small" bash "$TOOLS/go.sh" phone press; xcrun simctl shutdown "$(cat /tmp/phone.udid)"
