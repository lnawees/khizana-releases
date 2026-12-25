. "$TOOLS/xcodegen.sh"
xcrun simctl shutdown "$(cat /tmp/phone.udid)"
time bash "$TOOLS/build.sh"
bash "$TOOLS/boot.sh" pad "iPad (A16)" || xcrun simctl list devices available | grep -i ipad
bash "$TOOLS/go.sh" pad -i first turn home
