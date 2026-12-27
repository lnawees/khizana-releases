# the random finger is stopped: something it found is looked at first
pkill -f a-003 ; sleep 1; for i in 1 2 3; do pkill -f monkey.mjs; sleep 2; done; pgrep -fl "monkey|a-003" | cut -c1-200; cat /tmp/pad.udid; uptime
