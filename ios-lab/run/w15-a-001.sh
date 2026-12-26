xcrun simctl list runtimes | tail -9; xcodebuild -version; df -h / | tail -1
xcrun simctl list devicetypes | grep -iE "iphone (1[1-7]|8|X)|SE|mini" | head -40
bash "$TOOLS/wda.sh"
xcrun simctl list devices available | grep -iE "SE|mini|16e" | head
xcrun simctl create "Small" "iPhone SE (3rd generation)" | tail -1
bash "$TOOLS/boot.sh" phone "Small" || bash "$TOOLS/boot.sh" phone "iPhone SE (3rd generation)"
