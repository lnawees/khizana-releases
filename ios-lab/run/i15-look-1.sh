# WID-8: what this Mac knows of the widgets, and how its desktop takes one
swiftc -O -o /tmp/hand "$TOOLS/hand.swift" 2>&1 | grep error
for i in $(seq 900); do [ -f /tmp/lab/out/desk-1/exit.txt ] && break; sleep 3; done
APP=$(cat /tmp/mac-app.path); sudo rm -rf /Applications/Khizana.app; ditto "$APP" /Applications/Khizana.app; sw_vers
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
defaults write com.apple.universalaccess reduceMotion -bool false
shot 0; open /Applications/Khizana.app; sleep 25; shot 1-khizana
pgrep -fl Khizana; log show --last 2m --predicate 'process == "Khizana" OR process == "KhizanaWidgets"' --style compact 2>/dev/null | grep -i "widget\|group\|sandbox\|deny" | tail -20 | cut -c1-260
pluginkit -mAvvv -p com.apple.widgetkit-extension 2>/dev/null | grep -A8 -i khizana | sed "s#$HOME#~#g"
G=~/Library/Group\ Containers/group.org.khizanalibrary.app; ls -la "$G" "$G/widgets" 2>&1 | head -30
defaults read com.apple.notificationcenterui 2>&1 | cut -c1-200 | head -60
ls ~/Library/Containers | grep -i "notif\|chrono\|widget"; ls ~/Library/Group\ Containers | head -40
osascript -e 'tell application "System Events" to get name of every process whose visible is true'
# the desktop's own menu
osascript -e 'tell application "System Events" to set visible of process "Khizana" to false'; sleep 1
/tmp/hand right 300 500; sleep 2; shot 2-menu
