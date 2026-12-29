# the iPhone again: the first time the welcome window stood over the book
pkill -f serve.mjs; export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/boot.sh" phone "iPhone 17" | tail -3; U=$(cat /tmp/phone.udid); xcrun simctl terminate "$U" org.khizanalibrary.app 2>/dev/null; xcrun simctl install "$U" "$(cat /tmp/app.path)"
D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; rm -rf "$D"/library.sqlite* "$D/library.idx"; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
bash "$TOOLS/go.sh" phone hl2 | grep -v '^[0-9]*:'
