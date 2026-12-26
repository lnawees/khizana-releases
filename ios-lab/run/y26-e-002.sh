pgrep -fl "lab/.*a-002" | cut -c1-200
pkill -f "a-002/run.sh"; pkill -f "/tmp/lab/bin/a-002"; sleep 1; pgrep -fl "a-002"
