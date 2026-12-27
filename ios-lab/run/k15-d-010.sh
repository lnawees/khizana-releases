# what the app's binary asks of the system (Apple refuses an upload that says nothing of it)
for i in $(seq 200); do [ -e /tmp/ready-11 ] && break; sleep 5; done
bash "$TOOLS/refs.sh"
