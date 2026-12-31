# the iPad with the newest movement of the system built in: a book's window, a cover's, from a list, upright and on its side
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/build.sh" > /tmp/build-z8.log 2>&1; grep -E "^khizana|^built|error:|BUILD" /tmp/build-z8.log | tail -6 | cut -c1-300
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad8.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad8.log | head -4
BOOK='مباحث' ONLY='^(book|covers|books|downloads)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
BOOK='العروة' ONLY='^(book|covers|books)$' SIDE=1 bash "$KZ/tools/ios-try/run.sh" moves
