# Safari's icons are the same points on every screen (seen on an iPhone 17 and an iPad): the other screens are left out, and the Mac is
# given to the closing (PERF-4)
pkill -f tools/safari.sh; sleep 1; pkill -f "xcodebuild.*WebDriverAgent" ; sleep 1
xcrun simctl list devices booted
for n in "iPhone 17 Pro Max" "iPhone SE (3rd generation)" "iPad Pro 13-inch (M5)" "iPad mini (A17 Pro)"; do xcrun simctl shutdown "$n" 2>&1 | head -1; done
sleep 5; xcrun simctl list devices booted; uptime
