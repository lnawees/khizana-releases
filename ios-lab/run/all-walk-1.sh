# the app and the simulator first (the two other lanes)
for i in $(seq 330); do [ -f /tmp/lab/out/app-1/exit.txt ] && [ -f /tmp/lab/out/finger-1/exit.txt ] && break; sleep 10; done
cat /tmp/lab/out/*-1/exit.txt; cat /tmp/app.path /tmp/phone.udid
bash "$TOOLS/go.sh" phone -i seed place press
