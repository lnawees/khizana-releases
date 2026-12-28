#!/bin/bash
# WebDriverAgent for the simulators, once.
R=$(ls -d /tmp/wda/Build/Products/*simulator/WebDriverAgentRunner-Runner.app 2>/dev/null)
[ -n "$R" ] && [ -f "$R/Info.plist" ] && [ -f "$R/PlugIns/WebDriverAgentRunner.xctest/Info.plist" ] && exit 0
rm -rf /tmp/wda
mkdir -p /tmp/wda-src && cd /tmp/wda-src
npm pack --silent appium-webdriveragent@latest && tar xzf appium-webdriveragent-*.tgz && cd package
cat package.json | python3 -c 'import json,sys; print("wda", json.load(sys.stdin)["version"])'
time xcodebuild build-for-testing -project WebDriverAgent.xcodeproj -scheme WebDriverAgentRunner -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/wda ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO COMPILER_INDEX_STORE_ENABLE=NO GCC_TREAT_WARNINGS_AS_ERRORS=0 > /tmp/wda-build.log 2>&1 || grep -E "error:|BUILD" /tmp/wda-build.log | head -20
tail -3 /tmp/wda-build.log
ls -d /tmp/wda/Build/Products/*simulator/WebDriverAgentRunner-Runner.app
