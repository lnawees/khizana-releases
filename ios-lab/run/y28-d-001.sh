# the systems between: iOS 26.5 and 17.5 on this Mac too (the Intel one is too slow to film them)
df -h / | tail -1; xcrun simctl list runtimes | cut -c1-120
( time xcodebuild -downloadPlatform iOS -buildVersion 26.5 2>&1 | tail -3 ) 2>&1 | cut -c1-300
( time xcodebuild -downloadPlatform iOS -buildVersion 17.5 2>&1 | tail -3 ) 2>&1 | cut -c1-300
xcrun simctl list runtimes | cut -c1-120; df -h / | tail -1
