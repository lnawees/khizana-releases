# iPadOS 27.2: the same cure filmed there, where nothing was late: does anything show as the copies come and go? Then the finger at random again
bash "$TOOLS/build.sh" > /tmp/build-2.txt 2>&1 || { tail -30 /tmp/build-2.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-2.txt
bash "$TOOLS/go.sh" pad -i up late
TIMES=1 bash "$TOOLS/go.sh" pad opening
SEED=84 COUNT=120 bash "$TOOLS/go.sh" pad monkey
uptime
