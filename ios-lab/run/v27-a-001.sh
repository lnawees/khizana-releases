xcrun simctl list runtimes | tail -6; xcodebuild -version
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" phone "iPhone 17" 27.0
bash "$TOOLS/app.sh" take x26/a-040
time bash "$TOOLS/go.sh" phone -i first home reader flow zoomcap zoom sideways
