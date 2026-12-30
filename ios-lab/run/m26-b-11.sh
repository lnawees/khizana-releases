# (waits for the app: lane a) every way of waiting for the page that came, on its side; then the report window on an iPad both ways up
while [ ! -f /tmp/lab/out/a-7/exit.txt ]; do sleep 4; done; cat /tmp/lab/out/a-7/exit.txt
SIDE=1 PUT=-i ONLY="^way" bash "$KZ/tools/ios-try/run.sh" moves
