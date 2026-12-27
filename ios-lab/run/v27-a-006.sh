# TestFlight's build 7, for this Mac's simulators
for i in $(seq 60); do [ -e /tmp/stopped-7 ] && break; sleep 1; done
export REF=claude/project-thread-6phqo4; rm -f /tmp/ready-7
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path; touch /tmp/ready-7
