# the bar with a mouse
until [ -f "$DESK/built" ]; do sleep 5; done
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
ear; up; sleep 2; down; books; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$BOX/Library/Application Support/Khizana/library.sqlite"
up; quiet; down; up; place; front; sleep 2
python3 "$TOOLS/mac/sel.py"; faults 10m 6
