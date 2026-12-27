# iOS 17.5 for this Mac, to walk the last build on it as well
df -h / | tail -1; time xcodebuild -downloadPlatform iOS -buildVersion 17.5 2>&1 | tail -3; xcrun simctl list runtimes | grep "iOS 17"
