xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i held seltap grab filmheld handles mushaf
