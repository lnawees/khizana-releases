# older systems for this Mac: does the copy made with the newest kit (Xcode 27) begin on them, as TestFlight says («iOS 16.4 or later»)?
df -h / | tail -1
for v in 17.5 16.4 18.6; do (time xcodebuild -downloadPlatform iOS -buildVersion $v) > /tmp/dl-$v.txt 2>&1; tr '\r' '\n' < /tmp/dl-$v.txt | grep -vE "^$|Downloading" | tail -5; touch /tmp/rt-$v; xcrun simctl list runtimes | grep iOS; done
df -h / | tail -1
