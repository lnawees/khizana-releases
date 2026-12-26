# the old systems again, for the last fixes: an iPad with iOS 16.4: a verse held, whole pages
for i in $(seq 260); do xcrun simctl list runtimes | grep -q "iOS-16-4" && break; sleep 3; done
xcrun simctl create "Old16Pad" com.apple.CoreSimulator.SimDeviceType.iPad-9th-generation com.apple.CoreSimulator.SimRuntime.iOS-16-4
xcrun simctl create "Old16" com.apple.CoreSimulator.SimDeviceType.iPhone-14 com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" pad "Old16Pad" 16.4
bash "$TOOLS/go.sh" pad -i held mushaf leaf whole reader
