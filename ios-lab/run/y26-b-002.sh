until grep -q "^== zoom" /tmp/lab/out/a-007/log.txt || [ -f /tmp/lab/out/a-007/exit.txt ]; do sleep 2; done
pkill -f "a-007/run.sh"; pkill -f "/tmp/lab/bin/a-007"
export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build.txt | head -20; tail -40 /tmp/build.txt; exit 1; }
grep khizana /tmp/build.txt | head -2; tail -3 /tmp/build.txt
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" pad -i killsize killed turn turnlog
