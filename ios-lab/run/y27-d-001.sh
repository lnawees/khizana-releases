uptime; pgrep -fl "simctl|build.sh|tauri|cargo|rustc" | cut -c1-140 | head; tail -c 300 /tmp/build-a.txt; [ -z "$(pgrep -f 'simctl shutdown')" ] || { sleep 20; pkill -f "simctl shutdown"; }
