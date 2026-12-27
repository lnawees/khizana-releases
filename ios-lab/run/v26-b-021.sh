# the same on an iPad, once the iPhone's are done (one simulator at a time)
for i in $(seq 9000); do [ -e /tmp/phone-done6 ] && break; sleep 1; done
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/go.sh" pad -i longs first home reader sheets glass wins frames
