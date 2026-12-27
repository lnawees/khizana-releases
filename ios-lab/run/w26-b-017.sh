# the same film on iOS 17.5, where the system chooses its own word again at every tremble
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i filmheld seltap
