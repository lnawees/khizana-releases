# iPadOS / iOS 27.2, khizana 4cba0536 with the two open interface PRs laid over it: an iPhone's films of pages come back to and places gone to at once, then a finger at random on it, then on the iPad on its side
unset WAYS PLACES
export MERGE="429 430"
bash "$TOOLS/build.sh" > /tmp/build-4.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-4.txt | head -20; tail -30 /tmp/build-4.txt; exit 1; }; grep -E "^khizana|^with|^built" /tmp/build-4.txt
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 45); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
id=$(cat /tmp/phone.udid); xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" -b | tail -1
for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
SIMCTL_CHILD_USE_PORT=8100 xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 40); do curl -s -m 3 http://127.0.0.1:8100/status > /tmp/wda-phone.json && break; sleep 1.5; done; head -c 120 /tmp/wda-phone.json; echo
bash "$TOOLS/go.sh" phone -i first home jumps
PLACES="home mine all results" bash "$TOOLS/go.sh" phone late
SEED=87 COUNT=140 bash "$TOOLS/go.sh" phone monkey
bash "$TOOLS/go.sh" phone reader wins
uptime
