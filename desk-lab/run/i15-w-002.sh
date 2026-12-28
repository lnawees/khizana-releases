# a finger for it, and the iPhone, once the app is built (one thing at a time on this Mac)
until [ -f "$DESK/xcode" ]; do sleep 2; done
export TOOLS=$TOOLS/ios; xcodebuild -version; xcrun simctl list devices available | grep -E "iPhone 17|--" | head -30
for i in $(seq 500); do [ -f /tmp/ready ] && break; sleep 5; done
bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17"
