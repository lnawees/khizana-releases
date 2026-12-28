# the iPad, with the cure
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/go.sh" phone handle
U=$(cat /tmp/phone.udid); xcrun simctl shutdown "$U" & n=0; while kill -0 $! 2>/dev/null && [ $((++n)) -lt 60 ]; do sleep 1; done; pkill -f "simctl shutdown"
bash "$TOOLS/boot.sh" pad "iPad (A16)" | tail -4
U=$(cat /tmp/pad.udid); xcrun simctl terminate "$U" org.khizanalibrary.app; xcrun simctl install "$U" "$(cat /tmp/app.path)"
D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside-4"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside-4/"; done; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
bash "$TOOLS/go.sh" pad sel selmore seltools
# points 8 to 12
one() {
  bash "$TOOLS/go.sh" $1 newuser; U=$(cat /tmp/$1.udid); xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2
  D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside-$1"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside-$1/"; done
  cp "$DESK/rel/desk-lab/files/out.sqlite" "$D/library.sqlite"; bash "$TOOLS/go.sh" $1 rest
  C="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)"; find "$C" "$(dirname "$C")/../Shared" \( -name "*.pdf" -o -name "*.docx" \) -size +1k 2>/dev/null | while read -r f; do ls -la "$f" | cut -c1-30,30-400; cp "$f" "$OUT/$1-$(basename "$f" | tr ' ' '_')"; done
}
one pad
