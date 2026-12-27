# WID-8: GitHub's Macs come without the program that shows widgets: started here, then the gallery
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
P=/System/Library/LaunchAgents/com.apple.notificationcenterui.plist; ls -la $P; pgrep -fl "NotificationCenter|chronod|WindowManager"; launchctl print-disabled gui/$(id -u) | grep -i "notif\|chrono\|widget"
launchctl enable gui/$(id -u)/com.apple.notificationcenterui.agent; launchctl bootstrap gui/$(id -u) $P; launchctl kickstart gui/$(id -u)/com.apple.notificationcenterui.agent; sleep 5
pgrep -fl NotificationCenter || { open -g /System/Library/CoreServices/NotificationCenter.app; sleep 5; pgrep -fl NotificationCenter; }
/tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 2; shot 0-menu; /tmp/hand click 358 588; sleep 8; shot 1-gallery
/tmp/hand text "خزانة"; sleep 5; shot 2-khizana
osascript -e 'tell application "System Events" to get {name, position, size} of every window of process "NotificationCenter"' 2>&1
