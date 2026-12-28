# two books of one name by the books' order, and the sign on what was tapped, on the iPad
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/pad.udid); xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2; D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside7"; for f in "$D"/library.sqlite* "$D"/online.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside7/"; done; cp "$DESK/rel/desk-lab/files/out.sqlite" "$D/library.sqlite"
sed -i '' -e "/^  \['500 pages/d" -e "/^  \['a table/d" -e "/^  \['three volumes/d" "$STEPS/rest.mjs"; bash "$TOOLS/go.sh" pad rest
