# (one Mac builds the app for both Intel ones: this one only walks)
pkill -f "a-001/run.sh"; pkill -f "/tmp/lab/bin/a-001/"; pkill -f "tauri ios build"; pkill xcodebuild; pkill cargo; pkill rustc; sleep 2; pgrep -fl "a-001|tauri|cargo" | cut -c1-150; uptime
