bash "$TOOLS/wda.sh"
xcrun simctl list devices available | head -60
bash "$TOOLS/boot.sh" phone "iPhone 17" || bash "$TOOLS/boot.sh" phone "iPhone 16"
xcrun simctl io "$(cat /tmp/phone.udid)" screenshot "$OUT/boot.png"
