pkill -f "a-004/run.sh"; pkill -f "/tmp/lab/bin/a-004"; pkill -f "tauri ios build"; pkill xcodebuild; sleep 1; pgrep -fl "a-004|tauri"
