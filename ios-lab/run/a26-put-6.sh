# WID-6, WID-8: a press on each part, Khizana closed and open; then with a window in front
shot() { for t in 1 2 3; do screencapture -x -t jpg "$OUT/$1.jpg" && break; sleep 1; done; sleep .3; }
hide() { osascript -e 'tell application "System Events" to set visible of process "Khizana" to false'; sleep 2; }
shot 0-light
open /Applications/Khizana.app; sleep 14; /tmp/hand click 512 591; sleep 3; shot 1-in; pkill -x Khizana; sleep 3
pgrep -x Khizana || echo "Khizana is closed"; /tmp/hand click 170 184; sleep 14; shot 2-button-closed
hide; shot 3-handed; /tmp/hand click 160 80; sleep 5; shot 4-occasion
hide; /tmp/hand click 540 440; sleep 5; shot 5-search
hide; /tmp/hand click 548 510; sleep 6; shot 6-tool
hide; /tmp/hand click 100 300; sleep 5; shot 7-small
log show --last 3m --style compact --predicate 'process == "KhizanaWidgets"' 2>/dev/null | grep -iE "error|fault|deny" | cut -c1-200 | tail -5
