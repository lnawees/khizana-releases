# (words measured as drawn; the foot of the screen under a sheet)
for i in $(seq 400); do [ -f /tmp/lab/out/c-008/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-008
bash "$TOOLS/go.sh" pad -i lines sheets turnglide twice
