# what the page is told, on the iPad while the iPhone is walked
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/pad.udid); xcrun simctl install "$U" "$(cat /tmp/app.path)"; xcrun simctl launch "$U" org.khizanalibrary.app; sleep 15; xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2
D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$D"; rm -rf "$D"/library.sqlite* "$D/library.idx"; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
bash "$TOOLS/go.sh" pad selprobe
