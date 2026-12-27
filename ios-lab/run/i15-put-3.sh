# WID-8: the gallery again, now that the program that shows it has run a while; by the menu's own line
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
pgrep -fl NotificationCenter; /tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 2; /tmp/hand move 340 570; sleep 1; /tmp/hand move 358 588; sleep 1; shot 0-menu; /tmp/hand click 358 588; sleep 3; shot 1-gallery; sleep 6; shot 2-gallery
osascript -e 'tell application "System Events" to get {name, position, size} of every window of process "Notification Center"' 2>&1
log show --last 40s --style compact --predicate 'process == "NotificationCenter" OR process == "WindowManager"' 2>/dev/null | grep -iE "gallery|edit|widget" | cut -c1-240 | tail -25
