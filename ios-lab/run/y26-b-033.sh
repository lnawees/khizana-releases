# (main with my branch: the whole walk once more)
for i in $(seq 400); do [ -f /tmp/lab/out/c-013/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-013
bash "$TOOLS/go.sh" pad -i kinds lines verses reader turnglide slide sheets twice
