# WID-8: the gallery of this Mac's widgets, with Khizana's in it
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
osascript -e 'tell application "System Events" to get UI elements enabled' 2>&1
/tmp/hand key esc; sleep 1; /tmp/hand right 300 500; sleep 2; /tmp/hand click 358 588; sleep 8; shot 1-gallery
/tmp/hand text "خزانة"; sleep 5; shot 2-khizana
osascript -e 'tell application "System Events" to get name of every window of process "NotificationCenter"' 2>&1
