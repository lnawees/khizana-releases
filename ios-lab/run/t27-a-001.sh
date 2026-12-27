# what is to be merged, on iPadOS 27.2
bash "$TOOLS/calm.sh"
bash "$TOOLS/wda.sh"; uptime
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
bash "$TOOLS/app.sh" take v26/c-004
bash "$TOOLS/go.sh" pad -i first home
bash "$TOOLS/go.sh" pad pdfwrite
PART=prayer TIMES=8 bash "$TOOLS/go.sh" pad killedlog
bash "$TOOLS/go.sh" pad whole pages pdf quick killed asleep
