# WID-8: the widgets on the desktop, light and dark, with a made-up reader's books
shot() { screencapture -x -t jpg "$OUT/$1.jpg"; }
pkill -x Khizana; sleep 1; G=~/Library/Group\ Containers/group.org.khizanalibrary.app/widgets; cp /tmp/lab/rel/widget-lab/mac/state.json /tmp/lab/rel/widget-lab/mac/covers/*.jpg "$G/"
pkill chronod; pkill NotificationCenter; sleep 8; pgrep -fl NotificationCenter
/tmp/hand key esc; sleep 1; /tmp/hand right 500 480; sleep 3; shot 1-menu; /tmp/hand click 582 574; sleep 6; shot 2-edit
for p in "22 232" "202 52" "22 52"; do /tmp/hand click $p; sleep 2; done; shot 3-empty
/tmp/hand click 260 290; sleep 1; /tmp/hand text "خزانة"; sleep 6; shot 4-search
/tmp/hand click 752 378; sleep 3; /tmp/hand click 496 378; sleep 3; shot 5-two
/tmp/hand notch 630 560 -10 3; sleep 3; shot 6-further; /tmp/hand notch 630 560 -10 6; sleep 3; shot 7-end
