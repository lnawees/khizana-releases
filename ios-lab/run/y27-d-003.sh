# on to build 10 over build 9
pkill -f throwwords.mjs; sleep 1; pgrep -fl go.mjs | cut -c1-120
