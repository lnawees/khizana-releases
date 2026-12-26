# (stretched words that come apart on this system are stretched no more)
for i in $(seq 400); do [ -f /tmp/lab/out/c-009/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-009
bash "$TOOLS/go.sh" pad -i lines kinds reader
