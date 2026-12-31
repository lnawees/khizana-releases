# (the iPhone never went past its welcome page: that job of mine is ended; its film is closed rightly first)
pkill -INT -f 'recordVideo'; sleep 4
for p in $(pgrep -f '/tmp/lab/bin/a-14/run.sh'); do kill -TERM -- "-$p"; done; sleep 1; pgrep -fl 'recordVideo|a-14' | head -3; true
