# the copy made with the newest kit (27) on an iPad that still has last year's system (26): does it begin, and draw
set -u
OUT="${OUT:-$PWD}"
date; (time xcodebuild -downloadPlatform iOS -buildVersion 26.5 -architectureVariant arm64) > /tmp/dl26.txt 2>&1 || (time xcodebuild -downloadPlatform iOS -buildVersion 26.4 -architectureVariant arm64) >> /tmp/dl26.txt 2>&1
tr '\r' '\n' < /tmp/dl26.txt | tail -6; date
R=$(xcrun simctl list runtimes | grep -E "iOS 26" | tail -1 | grep -oE "com\.apple\.\S+"); echo "runtime $R"
[ -n "$R" ] || exit 1
T=$(xcrun simctl list devicetypes | grep -E "iPad \(A16\)" | head -1 | grep -oE "com\.apple\.\S+[^)]"); echo "type $T"
D=$(xcrun simctl create kz26 "$T" "$R") || exit 1
echo "device $D"; xcrun simctl boot "$D"; (sleep 150; echo "slow") & W=$!
xcrun simctl bootstatus "$D" -b | tail -1; kill $W 2>/dev/null
APP=$(cat /tmp/app.path); plutil -p "$APP/Info.plist" | grep -E "DTSDKName|DTXcode\"|MinimumOS|CFBundleShortVersion"
xcrun simctl install "$D" "$APP" && xcrun simctl launch "$D" org.khizanalibrary.app
for i in 1 2 3; do sleep 12; xcrun simctl io "$D" screenshot --type=jpeg "$OUT/old-$i.jpg" > /dev/null 2>&1; sips -Z 1200 -s formatOptions 60 "$OUT/old-$i.jpg" > /dev/null 2>&1; done
xcrun simctl spawn "$D" launchctl list | grep -i khizana; ls -t ~/Library/Logs/DiagnosticReports 2>/dev/null | head -3
xcrun simctl terminate "$D" org.khizanalibrary.app; xcrun simctl launch "$D" org.khizanalibrary.app; sleep 10; xcrun simctl openurl "$D" "khizana://book/8990"; sleep 8
xcrun simctl io "$D" screenshot --type=jpeg "$OUT/old-4.jpg" > /dev/null 2>&1; sips -Z 1200 -s formatOptions 60 "$OUT/old-4.jpg" > /dev/null 2>&1
xcrun simctl spawn "$D" launchctl list | grep -i khizana; date
