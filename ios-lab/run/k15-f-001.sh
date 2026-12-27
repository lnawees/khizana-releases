bash "$TOOLS/calm.sh"; uptime; ps -Ao pcpu,etime,comm -r | head -14 | cut -c1-150
bash "$TOOLS/app.sh" take k26/a-001
