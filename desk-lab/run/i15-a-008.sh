# the walk with the mended copy put in the phone (go.sh phone -i)
export STEPS=$TOOLS/ios/steps; export TOOLS=$TOOLS/ios OUT; uptime
I=$(cat /tmp/app.path); [ "$(strings -a "$I/Khizana" | grep -c requiresMainThread)" -gt 0 ] || exit 1
xcrun simctl terminate booted org.khizanalibrary.app
bash "$TOOLS/go.sh" phone -i saves
