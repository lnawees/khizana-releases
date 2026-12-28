# a finger for it, and the iPhone, once the app is built (one thing at a time on this Mac)
export TOOLS=$TOOLS/ios; xcodebuild -version; xcrun simctl list devices available | grep -E "iPhone|--" | head -30
for i in $(seq 400); do [ -f /tmp/ready ] && break; sleep 5; done
bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17"
