# the oldest system Khizana says it runs on: iOS 16.4
xcrun simctl shutdown "$(cat /tmp/phone.udid)"
xcrun simctl create "Old16" com.apple.CoreSimulator.SimDeviceType.iPhone-14 com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" phone "Old16" 16.4
bash "$TOOLS/go.sh" phone -i first home pages reader turn slide zoom handles
