# … and iPadOS 17.5
export WAYS='{"asis":"","land":"html.kzland :is(.hrow, .hm-ccards, .restabs, .continue, .adswipe, .adleafs) { overflow-x: hidden !important; }"}'
id=$(cat /tmp/pad.udid)
( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
xcrun simctl create Old17 "iPad (10th generation)" com.apple.CoreSimulator.SimRuntime.iOS-17-5
bash "$TOOLS/boot.sh" pad Old17 17.5
bash "$TOOLS/go.sh" pad -i first home
bash "$TOOLS/go.sh" pad up late
mkdir -p /tmp/lab/out/b-006/o17; mv /tmp/lab/out/b-006/*.mp4 /tmp/lab/out/b-006/o17/ 2>/dev/null
bash "$TOOLS/go.sh" pad side late up
mkdir -p /tmp/lab/out/b-006/o17s; mv /tmp/lab/out/b-006/*.mp4 /tmp/lab/out/b-006/o17s/ 2>/dev/null
uptime
