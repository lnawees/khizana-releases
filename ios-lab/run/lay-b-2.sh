# (waits for the app: lane a) every main screen of an iPad, both ways up
while [ ! -f /tmp/lab/out/a-1/exit.txt ]; do sleep 5; done; cat /tmp/lab/out/a-1/exit.txt
bash "$TOOLS/go.sh" pad -i sides
