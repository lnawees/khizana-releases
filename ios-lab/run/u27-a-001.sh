bash "$TOOLS/calm.sh"
bash "$TOOLS/wda.sh"; uptime
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
ps -Ao pcpu,pmem,etime,comm -r | head -12 | cut -c1-160
bash "$TOOLS/app.sh" take y26/a-002
time bash "$TOOLS/go.sh" pad -i first home turn turnlog zoom sideways
