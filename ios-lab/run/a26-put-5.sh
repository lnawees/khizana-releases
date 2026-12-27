# WID-8: the search too, and all of them light and dark
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; sleep .5; }
osascript -e 'tell application "System Events" to set autohide of dock preferences to true'
/tmp/hand right 760 300; sleep 3; shot 0-menu; /tmp/hand click 842 394; sleep 6; /tmp/hand click 260 290; sleep 1; /tmp/hand text "خزانة"; sleep 6; /tmp/hand notch 630 560 -10 15; sleep 3; shot 1-end; /tmp/hand click 752 535; sleep 3; /tmp/hand click 835 737; sleep 5; shot 2-dark
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to false'; sleep 6; shot 3-light
