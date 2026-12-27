# (the build and the simulator's first start swamp this Mac: the app y26 built is taken instead)
pkill -f "a-001/run.sh"; pkill -f tools/build.sh; pkill -x cargo; pkill -x rustc; sleep 2
bash "$TOOLS/app.sh" take y26/c-005
touch /tmp/lab/out/a-001/app.pieces
uptime
