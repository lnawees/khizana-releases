# the empty page again: the app put on anew over a library it never saw, as the walk that met it
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/pad.udid)
for i in 1 2 3 4 5 6; do
  xcrun simctl terminate "$U" org.khizanalibrary.app 2>/dev/null; xcrun simctl install "$U" "$(cat /tmp/app.path)"
  D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside8-$i"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside8-$i/"; done; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
  bash "$TOOLS/go.sh" pad blank1 | grep -v '^2[0-9]:'
done
