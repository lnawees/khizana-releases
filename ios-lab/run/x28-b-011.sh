# the same iPhone started anew (its films were empty): pages come back to far down, filmed: do the rows of covers stand there with the page on iOS 26.5?
id=$(cat /tmp/phone.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
killall -9 com.apple.CoreSimulator.CoreSimulatorService 2>/dev/null; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
( xcrun simctl io "$id" recordVideo --codec=h264 --force /tmp/try.mp4 & p=$!; sleep 4; kill -INT $p; for i in $(seq 20); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill -9 $p 2>/dev/null; ls -la /tmp/try.mp4 )
export WAYS='{"asis":"","land":"html.kzland :is(.hrow, .hm-ccards) { overflow-x: hidden !important; }"}'
bash "$TOOLS/go.sh" phone late
uptime
