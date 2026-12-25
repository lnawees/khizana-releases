xcrun simctl list runtimes | tail -9; xcodebuild -version
bash "$TOOLS/wda.sh"
xcrun simctl list devices available | grep -A14 "iOS 18" | head -40
bash "$TOOLS/boot.sh" phone "iPhone 16" 18.6 || bash "$TOOLS/boot.sh" phone "iPhone 16" 18.5
bash "$TOOLS/app.sh" take x26/b-002
bash "$TOOLS/go.sh" phone -i first home reader
