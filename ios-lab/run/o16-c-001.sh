time xcodebuild -downloadPlatform iOS -buildVersion 16.4 2>&1 | tr '\r' '\n' | tail -3
xcrun simctl list runtimes | tail -9; df -h / | tail -1
