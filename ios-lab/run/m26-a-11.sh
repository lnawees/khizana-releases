# the app built with the last of it, put in anew, and walked on its side: the report closed and sent with the keyboard up, a book from «التنزيلات»
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-fzphcq && git reset -q --hard FETCH_HEAD && git log -1 --format='khizana %h %s'
bash "$TOOLS/build.sh" > /tmp/build-a11.log 2>&1; tail -3 /tmp/build-a11.log | cut -c1-300; grep -E "error:|BUILD" /tmp/build-a11.log | tail -5 | cut -c1-300
PUT=-i SIDE=1 ONLY="^(report|thanks)$" bash "$KZ/tools/ios-try/run.sh" moves
SIDE=1 ONLY="^(downloads)$" bash "$KZ/tools/ios-try/run.sh" moves
