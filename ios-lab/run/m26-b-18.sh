# a Mac's own web view: the page's movements as they are, filmed
cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh
REF=cb0b9d57360062cce5db0ab77930322e6d4674a3 bash /tmp/mac.sh "$OUT"
