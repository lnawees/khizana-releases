xcrun simctl shutdown "$(cat /tmp/phone.udid)" || true
uptime; memory_pressure | tail -1; ps aux | sort -rk3 | head -8 | cut -c1-150
SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch --terminate-running-process "$(cat /tmp/pad.udid)" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 60); do curl -s -m 5 http://127.0.0.1:8101/status | head -c 200 && break; sleep 2; done
ls -t ~/Library/Logs/DiagnosticReports 2>/dev/null | head -5
bash "$TOOLS/go.sh" pad -i first turn home
