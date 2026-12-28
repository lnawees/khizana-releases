# the bar with a mouse
until [ -f "$DESK/built" ]; do sleep 5; done
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
front; sleep 1
python3 "$TOOLS/mac/sel.py"; faults 10m 6
