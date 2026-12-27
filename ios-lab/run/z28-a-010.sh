# iPadOS 27.2: the cure of khizana 0f4cb52a filmed: pages come back to, opened, begun anew, upright and on its side: whole in the first frame, and does anything show as the copies go?
bash "$TOOLS/build.sh" > /tmp/build-10.txt 2>&1 || { tail -30 /tmp/build-10.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-10.txt
bash "$TOOLS/go.sh" pad -i up late
TIMES=1 bash "$TOOLS/go.sh" pad opening
mkdir -p /tmp/lab/out/a-010/up; mv /tmp/lab/out/a-010/*.mp4 /tmp/lab/out/a-010/up/ 2>/dev/null
bash "$TOOLS/go.sh" pad side late
TIMES=1 bash "$TOOLS/go.sh" pad opening up
SEED=84 COUNT=120 bash "$TOOLS/go.sh" pad monkey
uptime
