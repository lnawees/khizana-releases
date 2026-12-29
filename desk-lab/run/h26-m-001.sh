# 1.1.2 on this Mac itself, by a mouse (after the simulators, whose build and finger have the machine first)
export CARGO_TARGET_DIR="$KZ/target"; until [ -f /tmp/ios-done ] || [ $((++n)) -gt 1000 ]; do sleep 5; done; pkill -f Simulator; pkill -f serve.mjs
BUILD=1 bash "$TOOLS/mac/build.sh" > "$DESK/build.txt" 2>&1 || { grep -E "error(:|\[)|fatal" "$DESK/build.txt" | head; tail -5 "$DESK/build.txt"; exit 1; }
grep -E "^khizana" "$DESK/build.txt"
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
ear; up; sleep 2; down; books; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$BOX/Library/Application Support/Khizana/library.sqlite"
up; quiet; down; up; place; front; sleep 2
python3 "$TOOLS/mac/hl2.py"; faults 10m 6
