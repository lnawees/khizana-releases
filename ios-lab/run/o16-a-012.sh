# the look of a turned list drawn at once, its row held until the page has settled
for i in $(seq 60); do [ -e /tmp/stopped-3 ] && break; sleep 1; done
export REF=claude/project-thread-6phqo4
rm -f /tmp/ready-12
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -1; cat /tmp/app.path; touch /tmp/ready-12
