ls -td ~/Library/Developer/Xcode/DerivedData/khizana-*/Build/Products/release-iphonesimulator/Khizana.app | head -1 > /tmp/app.path; cat /tmp/app.path
ls -la "$(cat /tmp/app.path)" | head -20
uptime
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
uptime
time bash "$TOOLS/go.sh" pad -i first home turn
