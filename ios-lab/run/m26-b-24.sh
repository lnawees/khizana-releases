# (the iPhone's films so far showed only its welcome page: that job of mine is ended, and begun again rightly as a-14)
for p in $(pgrep -f '/tmp/lab/bin/a-13/run.sh'); do ps -o pid,command -p "$p"; kill -TERM -- "-$p"; done; sleep 2; pgrep -fl 'recordVideo' | head -3; pkill -INT -f 'simctl io .* recordVideo'; true
