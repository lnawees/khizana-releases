# (waits for the app with its own movements: lane a)
while [ ! -f /tmp/lab/out/a-2/exit.txt ]; do sleep 5; done; cat /tmp/lab/out/a-2/exit.txt
PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
SIDE=1 bash "$KZ/tools/ios-try/run.sh" moves
