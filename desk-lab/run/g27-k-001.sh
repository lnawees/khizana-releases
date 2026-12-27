# h-002 ran beside z-002 (two programs at once, one of them closed by the other): ended, to be run again alone
pkill -f "bin/h-002/run.sh"; sleep 1; pgrep -fl "bin/h-00" ; echo ended
