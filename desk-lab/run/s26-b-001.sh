# the app for the simulators; then a finger, the iPhone and the iPad (one thing at a time on this Mac)
export TOOLS=$TOOLS/ios; rm -f /tmp/ready; sw_vers -productVersion; sysctl -n hw.ncpu hw.memsize; xcodebuild -version; xcrun simctl list devices available | grep -E "iPhone 17|iPad|--" | head -40
time bash "$TOOLS/build.sh" > /tmp/build-1.txt 2>&1 || { grep -E "error(:|\[)|fatal|CONFLICT" /tmp/build-1.txt | head -20; tail -5 /tmp/build-1.txt; exit 1; }
grep -E "^khizana" /tmp/build-1.txt; cat /tmp/app.path; which ffmpeg avconvert; uptime
bash "$TOOLS/calm.sh" | tail -3
bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17"; touch /tmp/ready
bash "$TOOLS/boot.sh" pad "iPad (A16)"; touch /tmp/ready-pad; uptime
