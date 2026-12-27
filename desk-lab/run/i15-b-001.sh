# the app for the simulator
export TOOLS=$TOOLS/ios; rm -f /tmp/ready
time bash "$TOOLS/build.sh" > /tmp/build-1.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-1.txt | head -20; tail -40 /tmp/build-1.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-1.txt; cat /tmp/app.path; touch /tmp/ready; uptime
