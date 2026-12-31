# a page gone back to, in the phone that is on
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-0rf1jc && git reset -q --hard FETCH_HEAD && git log --oneline -1 | cat; cd - > /dev/null
bash "$TOOLS/go.sh" phone back; uptime
