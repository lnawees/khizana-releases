# an iPad with a finger
bash "$TOOLS/wda.sh" || exit 1
for n in "iPad (A16)" "iPad Air 11-inch (M4)" "iPad Air 11-inch (M3)" "iPad mini (A17 Pro)"; do bash "$TOOLS/boot.sh" pad "$n" && { touch /tmp/pad-up; exit 0; }; done
xcrun simctl list devices available | head -60; exit 1
