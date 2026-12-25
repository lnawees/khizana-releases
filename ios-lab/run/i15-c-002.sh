ls -td ~/Library/Developer/Xcode/DerivedData/khizana-*/Build/Products/release-iphonesimulator/Khizana.app | head -1 > /tmp/app.path; cat /tmp/app.path
bash "$TOOLS/wda.sh"
xcrun simctl list devices available | grep -A12 "iOS 18.6" | head -14
bash "$TOOLS/boot.sh" phone "iPhone 16" 18.6
time bash "$TOOLS/go.sh" phone -i first home reader
