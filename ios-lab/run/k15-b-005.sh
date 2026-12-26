xcrun simctl shutdown "$(cat /tmp/phone.udid)"
xcrun simctl create "Old17" com.apple.CoreSimulator.SimDeviceType.iPhone-15 com.apple.CoreSimulator.SimRuntime.iOS-17-5
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i first home pages reader turn slide zoom handles slip sheets keys inside press looks pdf wins picker killed
