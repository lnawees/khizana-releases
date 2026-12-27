# (the App Store page's pictures, iPad 13": 2064×2752)
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" pad "iPad Pro 13-inch (M5)" || bash "$TOOLS/boot.sh" pad "iPad Pro 13-inch (M4)"
time bash "$TOOLS/go.sh" pad -i store
