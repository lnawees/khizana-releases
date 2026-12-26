xcrun simctl list runtimes | tail -9; xcodebuild -version; df -h / | tail -1
bash "$TOOLS/wda.sh"
for v in 17.5 16.4; do echo "== iOS $v"; time xcodebuild -downloadPlatform iOS -buildVersion $v 2>&1 | tr '\r' '\n' | tail -3; done
xcrun simctl list runtimes | tail -9; df -h / | tail -1
xcrun simctl list devicetypes | grep -i "iphone 1[1-5]\|iphone 8\|SE" | head -20
