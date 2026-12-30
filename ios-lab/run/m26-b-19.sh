# the Mac again: the movements wait till what was drawn with them is painted
cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh
bash /tmp/mac.sh "$OUT"
