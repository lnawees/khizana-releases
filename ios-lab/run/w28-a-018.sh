# iPadOS 16.4: the cure of khizana 0f4cb52a filmed there, where the rows and the bars came latest
bash "$TOOLS/build.sh" > /tmp/build-18.txt 2>&1 || { tail -30 /tmp/build-18.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-18.txt
unset WAYS
bash "$TOOLS/go.sh" pad -i up late
TIMES=1 bash "$TOOLS/go.sh" pad opening
mkdir -p /tmp/lab/out/a-018/up; mv /tmp/lab/out/a-018/*.mp4 /tmp/lab/out/a-018/up/ 2>/dev/null
bash "$TOOLS/go.sh" pad side late up
uptime
