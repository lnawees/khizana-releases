# (the first try to bring iOS 16.4 ended with «Unable to connect to simulator»)
for i in 1 2 3; do time xcodebuild -downloadPlatform iOS -buildVersion 16.4 2>&1 | tr '\r' '\n' | tail -3; xcrun simctl list runtimes | grep "iOS-16-4" && break; sleep 5; done
xcrun simctl list runtimes | tail -9; df -h / | tail -1
