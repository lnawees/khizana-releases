# (the App Store page's pictures again, iPhone 6.9": 1320×2868)
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17 Pro Max"
time bash "$TOOLS/go.sh" phone -i store
