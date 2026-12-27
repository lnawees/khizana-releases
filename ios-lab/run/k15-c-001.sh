# (the oldest systems Khizana says it runs on)
for v in 17.5 16.4; do echo "== iOS $v"; time xcodebuild -downloadPlatform iOS -buildVersion $v 2>&1 | tr '\r' '\n' | tail -3; done
xcrun simctl list runtimes | tail -9; df -h / | tail -1
