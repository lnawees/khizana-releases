xcrun simctl list runtimes | tail -6; xcodebuild -version
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.0 || xcrun simctl list devices available | grep -i ipad
bash "$TOOLS/app.sh" take x26/a-040
time bash "$TOOLS/go.sh" pad -i first home turn turnlog zoom sideways
