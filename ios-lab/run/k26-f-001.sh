# (the simulator rests while the app is built)
bash "$TOOLS/calm.sh"; uptime; ps -Ao pcpu,etime,comm -r | head -14 | cut -c1-150
