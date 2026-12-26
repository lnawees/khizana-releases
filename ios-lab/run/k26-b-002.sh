# (the App Store page's pictures, iPhone 6.3": 1206×2622)
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17 Pro"
time bash "$TOOLS/go.sh" phone -i store
