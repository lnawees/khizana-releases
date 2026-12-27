# WID-8: the other two on the desktop, then all of them, light and dark
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; sleep .5; }
shot 1-now; /tmp/hand notch 630 560 10 12; sleep 2; /tmp/hand notch 630 560 -10 3; sleep 3; shot 2-further
/tmp/hand click 495 567; sleep 3; /tmp/hand click 752 567; sleep 3; /tmp/hand notch 630 560 -10 12; sleep 3; shot 3-end
/tmp/hand click 495 500; sleep 3; shot 4-search
/tmp/hand click 835 737; sleep 5; shot 5-light
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to true'; sleep 6; shot 6-dark
