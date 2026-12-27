D=~/Library/Developer/CoreSimulator/Devices/$(cat /tmp/phone.udid)/data/Library/SpringBoard
ls -la $D; for f in $D/IconState*.plist; do echo "== $f"; plutil -convert xml1 -o - "$f" | head -400; done
xcrun simctl spawn "$(cat /tmp/phone.udid)" launchctl list | grep -i springboard
