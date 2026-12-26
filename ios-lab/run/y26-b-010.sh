# (the newest build: turned while the pages glide)
for i in $(seq 300); do [ -f /tmp/lab/out/c-005/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-005
bash "$TOOLS/go.sh" pad -i turnglide turn mine
