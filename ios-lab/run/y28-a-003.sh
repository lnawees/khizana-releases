# The simulators' own service died on this Mac: begun again, then what a-002 was to walk
( xcrun simctl shutdown all & p=$!; for i in $(seq 20); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
sudo killall -9 com.apple.CoreSimulator.CoreSimulatorService 2>/dev/null; killall -9 Simulator 2>/dev/null; sleep 8
for i in $(seq 20); do xcrun simctl list devices > /tmp/devs.txt 2>&1 && break; sleep 3; done; grep -c "(Shutdown)\|(Booted)" /tmp/devs.txt
grep "$(cat /tmp/pad.udid)" /tmp/devs.txt
id=$(cat /tmp/pad.udid); xcrun simctl boot "$id"; time xcrun simctl bootstatus "$id" -b | tail -2
for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 40); do curl -s -m 3 http://127.0.0.1:8101/status > /tmp/wda-pad.json && break; sleep 1.5; done; head -c 200 /tmp/wda-pad.json; echo
bash "$TOOLS/go.sh" pad -i first home up late
TIMES=1 bash "$TOOLS/go.sh" pad opening
SEED=84 COUNT=120 bash "$TOOLS/go.sh" pad monkey
uptime
