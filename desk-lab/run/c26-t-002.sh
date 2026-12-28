# the iPhone once more: the handles taken at once in the book, «شرح المتون» and «الأدعية»
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/phone.udid); xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2; D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside-2"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside-2/"; done; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
bash "$TOOLS/go.sh" phone sel seltools
