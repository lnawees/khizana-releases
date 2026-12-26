# the old iPad (iOS 16.4) from its first start, with the newest app
for i in $(seq 240); do [ -e /tmp/ready-12 ] && break; sleep 3; done
xcrun simctl uninstall "$(cat /tmp/pad.udid)" org.khizanalibrary.app
bash "$TOOLS/go.sh" pad -i first home whole mushaf lines
SIDE=1 bash "$TOOLS/go.sh" pad whole
bash "$TOOLS/go.sh" pad reader turnglide sheets
