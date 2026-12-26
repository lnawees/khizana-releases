for i in $(seq 400); do [ -f /tmp/lab/out/c-015/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-015
bash "$TOOLS/go.sh" pad -i mushaf inside
