# the app made with the newest kit (iOS 27's) on iOS 26.5: does everything stand as it did?
bash "$TOOLS/app.sh" take y27/a-006
plutil -p "$(cat /tmp/app.path)/Info.plist" | grep -E "DTSDKName|DTXcode |MinimumOS"
bash "$TOOLS/go.sh" phone -i home reader sheets strips side pressbox sidephone up
uptime
