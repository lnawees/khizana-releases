. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# can this Mac show such a window at all? a script's own, and TextEdit's
pkill -x Khizana; pkill -f openAndSavePanelService; sleep 1
(osascript -e 'tell application "Finder" to activate' -e 'tell application "Finder" to choose file name' > "$DESK/choose.txt" 2>&1 &); for i in $(seq 24); do "$DESK/windows" | grep -vE "^(Dock|Window Server|Wallpaper|Control Center)" > "$DESK/w.txt"; [ "$(wc -l < "$DESK/w.txt")" -gt 1 ] && break; sleep 0.5; done; echo "a script's: after $i halves"; cat "$DESK/w.txt"; shot script; pkill osascript
osascript -e 'tell application "TextEdit" to activate' -e 'delay 1' -e 'tell application "TextEdit" to make new document with properties {text:"x"}' -e 'delay 1' -e 'tell application "System Events" to keystroke "s" using command down'; for i in $(seq 24); do "$DESK/windows" | grep -E "TextEdit|Save|Khizana" > "$DESK/w.txt"; [ "$(wc -l < "$DESK/w.txt")" -gt 1 ] && break; sleep 0.5; done; echo "TextEdit's: after $i halves"; cat "$DESK/w.txt"; shot textedit
ps ax -o pid,etime,command | grep -E "[o]penAndSave" | cut -c1-120; pkill -x TextEdit; sw_vers
