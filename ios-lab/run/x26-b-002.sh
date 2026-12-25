# (the app of a-008, once it is built)
for i in $(seq 120); do grep -q "^installed" /tmp/lab/out/a-008/log.txt && break; sleep 3; done
bash "$TOOLS/app.sh" give
