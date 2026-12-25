. "$TOOLS/xcodegen.sh"
xcrun simctl list runtimes | tail -6; xcodebuild -version
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.0 || xcrun simctl list devices available | grep -i ipad
