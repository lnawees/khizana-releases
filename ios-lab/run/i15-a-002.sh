pkill -f "brew.rb"; pkill -f "tauri ios init"; pkill -f swift-build; sleep 3
. "$TOOLS/xcodegen.sh"; xcodegen --version
time bash "$TOOLS/build.sh"
