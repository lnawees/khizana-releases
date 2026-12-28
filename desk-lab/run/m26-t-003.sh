# points 8 to 12, and the mushaf's bar
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
down; mkdir -p "$DESK/aside/new"; mv "$BOX/Library/Application Support/Khizana" "$DESK/aside/new/"; mv "$BOX/Library/WebKit" "$DESK/aside/new/" ; ls "$BOX/Library"
ear; up; place; front; python3 "$TOOLS/mac/rest.py" new
down; books; cp "$DESK/rel/desk-lab/files/out.sqlite" "$BOX/Library/Application Support/Khizana/library.sqlite"
up; quiet; down; up; place; front; sleep 2; python3 "$TOOLS/mac/rest.py" rest; faults 15m 4
