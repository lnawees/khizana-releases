# the iPad waits till the iPhone's frames are measured: its step is put off (b-017 does it)
pkill -f "b-016" ; sleep 1; pgrep -fl "b-016|b-017|d-01" ; uptime
