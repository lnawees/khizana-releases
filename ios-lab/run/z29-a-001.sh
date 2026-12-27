# iPadOS 27.2: main of 27 December with the page beside as tall as the page read (khizana 28c564c3)
export REF=claude/project-thread-6phqo4; unset WAYS PLACES MERGE; rm -f /tmp/ready-1
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin "$REF" && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 28c564c39a882ab325abbe755e130c46d6842c64 ] && break; sleep 8; done
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-a.txt; cat /tmp/app.path; touch /tmp/ready-1
uptime
