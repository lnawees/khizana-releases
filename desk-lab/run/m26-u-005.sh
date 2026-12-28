# the system's own window for saving: why it does not come
pkill -f "mac/rest.py"; uptime; ps -Ao pcpu,pid,etime,comm -r | head -8; pgrep -fl "SavePanel|com.apple.appkit.xpc" | cut -c1-200
log show --last 12m --style compact --predicate '(process CONTAINS "avePanel" OR subsystem CONTAINS "OpenSavePanels" OR category == "OpenSavePanels")' 2>/dev/null | grep -v "^Timestamp" | head -50 | cut -c1-260
ls -t ~/Library/Logs/DiagnosticReports /Library/Logs/DiagnosticReports 2>/dev/null | grep -v Spotlight | head
