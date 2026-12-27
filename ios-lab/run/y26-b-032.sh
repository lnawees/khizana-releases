for i in $(seq 400); do [ -f /tmp/lab/out/c-012/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-012
bash "$TOOLS/go.sh" pad -i kinds lines verses
