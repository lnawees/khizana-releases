# (stretched words that come apart on this system are stretched no more: my branch's newest commit)
for i in $(seq 400); do [ -f /tmp/lab/out/c-010/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-010
bash "$TOOLS/go.sh" pad -i lines kinds verses reader
