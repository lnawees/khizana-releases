for i in $(seq 300); do [ -f /tmp/lab/out/a-002/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take w26/a-002
bash "$TOOLS/go.sh" phone -i turnglide turn slide mine
