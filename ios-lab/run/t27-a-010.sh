# where the Simulator is on this Mac
ls "$(xcode-select -p)/Applications"; mdfind -name Simulator.app 2>/dev/null | head; pgrep -fl Simulator | head -5 | cut -c1-200
open -a Simulator; echo "exit $?"; open "$(xcode-select -p)/Applications/Simulator.app"; echo "exit $?"; sleep 6; pgrep -fl "Simulator.app/Contents/MacOS|Device" | head -5 | cut -c1-200
osascript -e 'tell application "System Events" to get name of every process whose background only is false' 2>&1 | cut -c1-400
