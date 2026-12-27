# the walk's own way of looking may be what makes the PDF slow: ended, and the build after it too, so that the machine is free for a timing
pkill -f bin/b-002; pkill -f bin/a-002; sleep 2; pgrep -fa 'bin/[ab]-002' || true
