# the last build on an iPhone (iOS 26.5) from its first start, with books
xcrun simctl uninstall "$(cat /tmp/phone.udid)" org.khizanalibrary.app
bash "$TOOLS/go.sh" phone -i first home whole reader slide sheets
