# the mushaf, exports and the rest, once more: the system's own window for saving woken first
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
down; ear; osascript -e 'tell application "TextEdit" to activate' -e 'delay 6' -e 'tell application "System Events" to keystroke "o" using command down' -e 'delay 12' -e 'tell application "System Events" to key code 53' -e 'tell application "TextEdit" to quit' 2>&1; screencapture -x -t jpg "$OUT/woken.jpg"
up; quiet; down; up; place; front; sleep 3; python3 "$TOOLS/mac/rest.py" rest; faults 15m 4
