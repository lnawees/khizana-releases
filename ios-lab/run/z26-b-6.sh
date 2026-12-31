# the iPad once more, with the last cures: upright, then on its side
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad2.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad2.log | head -4
BOOK='مباحث' ONLY='^(books|newtab|book|covers|report|thanks|downloads|night)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
BOOK='العروة' ONLY='^(books|newtab|tools|book|covers|resume|report|reader)$' SIDE=1 bash "$KZ/tools/ios-try/run.sh" moves
