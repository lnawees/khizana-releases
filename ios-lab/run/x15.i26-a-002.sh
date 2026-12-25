# the build alone first: two simulators starting beside it leave it nothing
pkill -f boot.sh; pkill -f xcodebuild; pkill -f "brew.rb"; pkill -f "tauri ios init"; pkill -f swift-build
xcrun simctl shutdown all; sleep 3; uptime
. "$TOOLS/xcodegen.sh"; xcodegen --version
time bash "$TOOLS/build.sh"
