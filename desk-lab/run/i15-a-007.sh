# the same walk with the mended copy put in the phone (`-i`, forgotten in a-006, which tried the copy before it)
export STEPS=$TOOLS/ios/steps; export TOOLS=$TOOLS/ios OUT; uptime
I=$(cat /tmp/app.path); [ "$(strings -a "$I/Khizana" | grep -c requiresMainThread)" -gt 0 ] || exit 1
xcrun simctl terminate booted org.khizanalibrary.app
bash "$TOOLS/go.sh" -i phone saves
