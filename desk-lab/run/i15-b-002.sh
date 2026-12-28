# the app for the simulator, by the newest Xcode here (the one chosen by itself knows nothing of iOS 26)
pkill -f bin/w-001; ls -d /Applications/Xcode*.app; X=$(ls -d /Applications/Xcode_26*.app | sort -V | tail -1); sudo xcode-select -s "$X"; xcodebuild -version; touch "$DESK/xcode"
export TOOLS=$TOOLS/ios; rm -f /tmp/ready
time bash "$TOOLS/build.sh" > /tmp/build-2.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-2.txt | head -20; tail -40 /tmp/build-2.txt; exit 1; }
grep -E "^khizana|^with" /tmp/build-2.txt; cat /tmp/app.path; touch /tmp/ready; uptime
