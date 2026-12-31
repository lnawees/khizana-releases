# (the pages as pushed since the build began, put in its place as soon as the app is made: they are read from there)
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-0rf1jc && git log -1 --format='%h %s' FETCH_HEAD
while [ ! -f /tmp/lab/out/a-1/exit.txt ]; do sleep 1; done
git reset -q --hard FETCH_HEAD; git log -1 --format='pages of %h'
