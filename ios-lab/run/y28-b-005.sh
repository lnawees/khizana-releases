# iPadOS 26.5, then 17.5, on this quicker Mac: do the rows of covers come with the home page as it is come back to? and with the cure? (a prayer's page and «كتبي» too)
for i in $(seq 200); do [ -e /tmp/lab/out/d-002/exit.txt ] && break; sleep 5; done; xcrun simctl list runtimes | grep iOS
xcrun simctl list runtimes | grep -q 'iOS 26.5' || { echo 'no 26.5 here'; exit 1; }
export WAYS='{"asis":"","land":"html.kzland :is(.hrow, .hm-ccards, .restabs, .continue, .adswipe, .adleafs) { overflow-x: hidden !important; }"}'
id=$(cat /tmp/pad.udid); echo "$id" > /tmp/pad27.udid
( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
xcrun simctl create New26 "iPad (A16)" com.apple.CoreSimulator.SimRuntime.iOS-26-5
bash "$TOOLS/boot.sh" pad New26 26.5
bash "$TOOLS/go.sh" pad -i first home
bash "$TOOLS/go.sh" pad up late
mkdir -p /tmp/lab/out/b-005/n26; mv /tmp/lab/out/b-005/*.mp4 /tmp/lab/out/b-005/n26/ 2>/dev/null
bash "$TOOLS/go.sh" pad side late up
mkdir -p /tmp/lab/out/b-005/n26s; mv /tmp/lab/out/b-005/*.mp4 /tmp/lab/out/b-005/n26s/ 2>/dev/null
uptime
