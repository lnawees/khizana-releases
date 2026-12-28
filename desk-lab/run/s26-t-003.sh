# the cure tried on the iPhone: the words held and drawn on, «⋯», «بحث», and a finger that rests
until [ -f /tmp/ready2 ] || [ $((++n)) -gt 200 ]; do sleep 5; done
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/phone.udid); xcrun simctl terminate "$U" org.khizanalibrary.app; xcrun simctl install "$U" "$(cat /tmp/app.path)"
D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$DESK/aside-3"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside-3/"; done; cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
bash "$TOOLS/go.sh" phone selprobe; PART='book|waiting|⋯' bash "$TOOLS/go.sh" phone sel; bash "$TOOLS/go.sh" phone selmore seltools
