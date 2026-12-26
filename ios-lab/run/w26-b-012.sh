# why a whole page of the متن is higher than the screen; then the last build on an iPhone (iOS 26.5) from its first start, with books
bash "$TOOLS/go.sh" phone leaf
xcrun simctl uninstall "$(cat /tmp/phone.udid)" org.khizanalibrary.app
bash "$TOOLS/go.sh" phone -i first home whole reader slide sheets
