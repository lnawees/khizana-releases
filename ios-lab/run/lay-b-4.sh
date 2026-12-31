# the pages as they are now: what changed since the walk, on the iPad, then on the iPhone (one device at a time)
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-0rf1jc && git reset -q --hard FETCH_HEAD && git log --oneline -1 | cat; cd - > /dev/null
PART='^(two|until|home$|mybooks|klib|tools|notes|news|book-letters|book-index|readings)' bash "$TOOLS/go.sh" pad sides
timeout 90 xcrun simctl shutdown "$(cat /tmp/pad.udid)"
bash "$TOOLS/boot.sh" phone "iPhone 17"; uptime
PART='^(two|until|home$|mybooks|klib|tools|notes)' bash "$TOOLS/go.sh" phone sides; uptime
