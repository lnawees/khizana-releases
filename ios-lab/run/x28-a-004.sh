# the iPhone's app with the last commit (khizana PR 433: wherever the program puts a page it stands), once the walks before it have ended
for i in $(seq 3000); do [ -e /tmp/lab/out/b-008/exit.txt ] && break; sleep 1; done
export REF=claude/project-thread-6phqo4 MERGE="429 430"; rm -f /tmp/ready-4
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 9eb89e1a902bde008a551b0756fac0d68c7d5f16 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-b.txt; cat /tmp/app.path; touch /tmp/ready-4
uptime
