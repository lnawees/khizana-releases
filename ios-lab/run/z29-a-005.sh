# … and what the first walk of it still showed: the page grew once, the flight began too early
export REF=claude/project-thread-6phqo4; unset WAYS PLACES MERGE; rm -f /tmp/ready-5
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 68b2e7a1442067cbeb52eace392ed3d724eaf19c ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-5
uptime
