# the same iPad with what was cured of Ali's notes on build 12 (khizana a99a5954)
export REF=claude/project-thread-6phqo4; unset WAYS PLACES MERGE; rm -f /tmp/ready-2
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = a99a595416de4a1854a1db6371eeb19f87bae6c6 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-2
uptime
