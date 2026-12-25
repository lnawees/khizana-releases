#!/bin/bash
# An iPhone's and an iPad's simulators, and a finger for each (WebDriverAgent).  boot.sh "iPhone 17" "iPad (A16)"
xcodebuild -version
xcrun simctl list runtimes
pick() { xcrun simctl list devices available -j | python3 -c '
import json,sys
want=sys.argv[1]; best=None
for rt,ds in json.load(sys.stdin)["devices"].items():
    if "iOS" not in rt: continue
    v=[int(x) for x in rt.split("iOS-")[1].split("-")]
    for d in ds:
        if d["name"]==want and (best is None or v>best[0]): best=(v,d["udid"])
print(best[1] if best else "")' "$1"; }
i=0
for k in phone pad; do
  name=$([ $k = phone ] && echo "${1:-iPhone 17}" || echo "${2:-iPad (A16)}")
  id=$(pick "$name"); echo "$k: $name $id"
  echo "$id" > /tmp/$k.udid
  xcrun simctl boot "$id" || true
done
open -a Simulator || true
for k in phone pad; do time xcrun simctl bootstatus "$(cat /tmp/$k.udid)" -b | tail -2; done
xcrun simctl list devices booted
if [ ! -d /tmp/wda/Build ]; then
  mkdir -p /tmp/wda-src && cd /tmp/wda-src
  npm pack --silent appium-webdriveragent@latest && tar xzf appium-webdriveragent-*.tgz && cd package
  cat package.json | python3 -c 'import json,sys; print("wda", json.load(sys.stdin)["version"])'
  time xcodebuild build-for-testing -project WebDriverAgent.xcodeproj -scheme WebDriverAgentRunner -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/wda ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO COMPILER_INDEX_STORE_ENABLE=NO GCC_TREAT_WARNINGS_AS_ERRORS=0 > /tmp/wda-build.log 2>&1 || { grep -E "error:|BUILD" /tmp/wda-build.log | head -20; }
  tail -3 /tmp/wda-build.log
fi
R=$(ls -d /tmp/wda/Build/Products/*simulator/WebDriverAgentRunner-Runner.app)
ls "$R/Frameworks"
for k in phone pad; do
  id=$(cat /tmp/$k.udid); port=$([ $k = phone ] && echo 8100 || echo 8101)
  xcrun simctl install "$id" "$R"
  SIMCTL_CHILD_USE_PORT=$port xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
done
sleep 12
for p in 8100 8101; do curl -s -m 20 http://127.0.0.1:$p/status | head -c 500; echo; done
