# the first flick after a window was closed, on the iPad (it was put out for the iPhone's walk)
xcrun simctl boot "$(cat /tmp/pad.udid)"; xcrun simctl bootstatus "$(cat /tmp/pad.udid)" -b | tail -1
bash "$TOOLS/go.sh" pad -i after
