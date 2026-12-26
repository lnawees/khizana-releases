# (words cut by a hit, and brackets by a number: my branch's newest commit)
for i in $(seq 400); do [ -f /tmp/lab/out/c-011/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-011
bash "$TOOLS/go.sh" pad -i kinds measures lines
