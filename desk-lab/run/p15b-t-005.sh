# macOS 15, which shows its windows that save: the mouse on words with the cure, then exports, covers, a فهرس, two books of one name
. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"; export DESK
APP=$(cat "$DESK/app.path"); ear; pkill -9 -x Khizana
mkdir -p "$DESK/aside-5"; for f in "$BOX/Library/Application Support/Khizana/"online.sqlite*; do [ -e "$f" ] && mv "$f" "$DESK/aside-5/"; done
books; cp "$DESK/rel/desk-lab/files/out.sqlite" "$BOX/Library/Application Support/Khizana/library.sqlite"
up; quiet; down; up; place; front; sleep 3; python3 "$TOOLS/mac/rest.py" rest2; faults 15m 4
