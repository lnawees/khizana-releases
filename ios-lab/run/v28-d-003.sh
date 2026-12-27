pgrep -fl "simctl" | cut -c1-160; pkill -f "simctl shutdown"; sleep 4; pgrep -fl "simctl|build.sh" | cut -c1-160; uptime
