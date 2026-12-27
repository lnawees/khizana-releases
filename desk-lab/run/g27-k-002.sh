# h-016 waits for a film that does not end (the screen taken whole while it is filmed)
pgrep -fl "^screencapture|/screencapture"; pkill -INT screencapture; sleep 3; pkill -9 screencapture; echo ended
