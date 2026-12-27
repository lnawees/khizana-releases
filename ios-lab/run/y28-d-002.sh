# room for iOS 26.5: what this Mac has for a watch, a television and glasses goes (they are looked at by nothing here)
xcrun simctl runtime list | cut -c1-160
xcrun simctl runtime list -j | python3 -c '
import json,sys
for k,v in json.load(sys.stdin).items():
    r=v.get("runtimeIdentifier","")
    if any(x in r for x in ("tvOS","watchOS","xrOS","iOS-27-0","iOS-27-1")): print(k)' | while read id; do xcrun simctl runtime delete "$id" && echo "gone $id"; done
sleep 8; df -h / /System/Volumes/Data | tail -2
for i in 1 2 3; do ( time xcodebuild -downloadPlatform iOS -buildVersion 26.5 2>&1 | tail -4 ) 2>&1 | cut -c1-900; xcrun simctl list runtimes | grep -q "iOS 26.5" && break; sleep 10; done
xcrun simctl list runtimes | cut -c1-120; df -h / /System/Volumes/Data | tail -2
