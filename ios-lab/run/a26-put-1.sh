# WID-8: does this Mac's gallery of widgets open (an Intel one of GitHub's cannot draw it)?
swiftc -O -o /tmp/hand "$TOOLS/hand.swift" 2>&1 | grep error
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
sw_vers; launchctl enable gui/$(id -u)/com.apple.notificationcenterui.agent; launchctl bootstrap gui/$(id -u) /System/Library/LaunchAgents/com.apple.notificationcenterui.plist; sleep 5; pgrep -fl "NotificationCenter|Simulator.app"
osascript -e 'tell application "System Events" to set visible of (every process whose visible is true and name is not "Finder") to false' 2>&1
/tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 3; shot 1-menu
osascript -e 'tell application "System Events" to tell process "Finder" to get {name, position, size} of every menu item of menu 1 of (first scroll area)' 2>&1 | cut -c1-600
ls -t ~/Library/Logs/DiagnosticReports | head -4
