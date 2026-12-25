pkill -f "tools/build.sh first"; pkill -f "tauri ios build"; pkill -f xcodebuild; pkill -f cargo; sleep 2
time bash "$TOOLS/build.sh"
