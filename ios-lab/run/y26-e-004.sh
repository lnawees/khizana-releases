pkill -f "a-005/run.sh"; pkill -f "/tmp/lab/bin/a-005"; sleep 1; pgrep -fl "a-005"
bash "$TOOLS/go.sh" pad taptimes
