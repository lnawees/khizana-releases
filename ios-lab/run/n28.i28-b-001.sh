# an iPad and an iPhone, each with a finger
bash "$TOOLS/wda.sh" || exit 1
for n in "iPad (A16)" "iPad Air 11-inch (M4)" "iPad Air 11-inch (M3)" "iPad mini (A17 Pro)"; do bash "$TOOLS/boot.sh" pad "$n" && { touch /tmp/pad-up; break; }; done
for n in "iPhone 17" "iPhone 16"; do bash "$TOOLS/boot.sh" phone "$n" && { touch /tmp/phone-up; break; }; done
ls /tmp/pad-up /tmp/phone-up || xcrun simctl list devices available | head -60
