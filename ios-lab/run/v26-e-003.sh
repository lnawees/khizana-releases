# the iPad waits once more: a row of the list is measured first (b-018 does the iPad)
pkill -f "b-017" ; sleep 1; pgrep -fl "b-017|b-018|d-0" ; uptime
