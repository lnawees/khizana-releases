# WID-8: does this Mac's gallery of widgets open (an Intel one of GitHub's cannot draw it), before Khizana is there; then with Khizana
swiftc -O -o /tmp/hand "$TOOLS/hand.swift" 2>&1 | grep error
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
sw_vers; defaults write com.apple.universalaccess reduceMotion -bool false
launchctl enable gui/$(id -u)/com.apple.notificationcenterui.agent; launchctl bootstrap gui/$(id -u) /System/Library/LaunchAgents/com.apple.notificationcenterui.plist; sleep 5; pgrep -fl NotificationCenter
gallery() { /tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 2; shot $1-menu; /tmp/hand click 358 588; sleep 8; shot $1-gallery; }
gallery 1; ls -t ~/Library/Logs/DiagnosticReports | head -3; /tmp/hand key esc
for i in $(seq 900); do [ -f /tmp/lab/out/desk-1/exit.txt ] && break; sleep 3; done
sudo rm -rf /Applications/Khizana.app; ditto "$(cat /tmp/mac-app.path)" /Applications/Khizana.app; open /Applications/Khizana.app; sleep 20; shot 2-khizana
osascript -e 'tell application "System Events" to set visible of process "Khizana" to false'; sleep 1; gallery 3; /tmp/hand text "خزانة"; sleep 5; shot 4-search
osascript -e 'tell application "System Events" to get {name, position, size} of every window of process "Notification Center"' 2>&1
G=~/Library/Group\ Containers/group.org.khizanalibrary.app; ls -la "$G" "$G/widgets" 2>&1 | sed "s#$HOME#~#g" | head -30
