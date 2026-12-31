# the last cures, seen once: the foot of the home page and of «الكتب», books chosen both ways up (one device at a time)
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-0rf1jc && git reset -q --hard FETCH_HEAD && git log --oneline -1 | cat; cd - > /dev/null
xcrun simctl shutdown "$(cat /tmp/phone.udid)"
PART='^(two|until|home$|mybooks$|klib)' bash "$TOOLS/go.sh" pad sides; uptime
xcrun simctl shutdown "$(cat /tmp/pad.udid)"
bash "$TOOLS/boot.sh" phone "iPhone 17"; uptime
PART='^(two|until|home$|mybooks$|klib|notes)' bash "$TOOLS/go.sh" phone sides; uptime
