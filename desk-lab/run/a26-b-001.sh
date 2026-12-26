. "$TOOLS/mac/mac.sh"
swiftc -O -o "$DESK/screen" "$TOOLS/mac/screen.swift" 2>&1 | grep error; "$DESK/screen"
# the strip: a new tab by the hand, the window dragged by it, two clicks on it
down
L="$BOX/Library/Application Support/Khizana"
cp "$DESK/rel/desk-lab/files/library.sqlite" "$L/library.sqlite"; find "$L" -name "library.sqlite-*" -exec mv {} "$DESK/" \;
ear; up; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set position of window 1 to {0, 31}'; win
hand click 760 53; sleep 1; echo 'const { S } = await import("/js/state.js"); return ["tabs", document.querySelectorAll(".wtab").length, S.view]' | page; shot 1-plus
hand drag 400 50 440 90; sleep 0.6; win; shot 2-dragged
hand click 440 90 2; sleep 1.2; win; shot 3-twice
hand click 440 50 2; sleep 1.2; win
# the keys: each once
hand key cmd+t; sleep 0.6; echo 'return ["cmd+t", document.querySelectorAll(".wtab").length]' | page
hand key cmd+w; sleep 0.8; echo 'return ["cmd+w", document.querySelectorAll(".wtab").length]' | page
hand key cmd+shift+t; sleep 0.8; echo 'return ["cmd+shift+t", document.querySelectorAll(".wtab").length]' | page
hand key cmd+,; sleep 1; echo 'const { S } = await import("/js/state.js"); return ["cmd+,", S.view]' | page; shot 4-settings
