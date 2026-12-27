# (the turn once more, by what is seen; then the same app on 17.5: are letters drawn at whole sizes there too?)
bash "$TOOLS/go.sh" phone turnglide
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 5
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i lines
bash "$TOOLS/sizes.sh"
