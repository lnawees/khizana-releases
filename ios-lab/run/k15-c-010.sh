# this Mac is an Intel one: its simulators need an app of its own
pkill -f /tmp/lab/bin/b-012; rm -f /tmp/ready-12
export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path; touch /tmp/ready-12
