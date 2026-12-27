# iPadOS 26.5 on the same machine: the same question
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
xcrun simctl create New26 "iPad (A16)" com.apple.CoreSimulator.SimRuntime.iOS-26-5
bash "$TOOLS/boot.sh" pad New26 26.5
bash "$TOOLS/go.sh" pad -i first home marks
uptime
