# iOS 27.2, what a-004 built (khizana 4cba0536 with the pull requests 429 and 430 over it) on an iPhone, which this Mac had not started yet: pages come back to, places gone to at once, a finger at random
unset WAYS PLACES MERGE
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 45); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
bash "$TOOLS/boot.sh" phone "iPhone 17" 27.2 || exit 1
for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
bash "$TOOLS/go.sh" phone -i first home jumps
PLACES="home mine all results" bash "$TOOLS/go.sh" phone late
SEED=87 COUNT=140 bash "$TOOLS/go.sh" phone monkey
bash "$TOOLS/go.sh" phone reader wins
uptime
