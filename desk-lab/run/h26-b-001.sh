# 1.1.2 for the simulators, then a finger: the iPhone, the iPad; then the Mac's own copy and a mouse
export TOOLS0=$TOOLS TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
sw_vers -productVersion; sysctl -n hw.ncpu; rm -f /tmp/ready
bash "$TOOLS/calm.sh" | tail -2
time bash "$TOOLS/build.sh" > /tmp/build-1.txt 2>&1 || { grep -E "error(:|\[)|fatal" /tmp/build-1.txt | head; tail -5 /tmp/build-1.txt; exit 1; }
grep -E "^khizana" /tmp/build-1.txt; cat /tmp/app.path
bash "$TOOLS/wda.sh" | tail -2
one() {
  bash "$TOOLS/boot.sh" $1 "$2" | tail -3; U=$(cat /tmp/$1.udid); xcrun simctl install "$U" "$(cat /tmp/app.path)"
  xcrun simctl launch "$U" org.khizanalibrary.app; sleep 15; xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2
  D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; mkdir -p "$D"; rm -rf "$D"/library.sqlite* "$D/library.idx"
  cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
  bash "$TOOLS/go.sh" $1 hl2 | grep -v '^[0-9]*:'
}
one phone "iPhone 17"
U=$(cat /tmp/phone.udid); xcrun simctl shutdown "$U" & n=0; while kill -0 $! 2>/dev/null && [ $((++n)) -lt 60 ]; do sleep 1; done; pkill -f "simctl shutdown"
one pad "iPad (A16)"
touch /tmp/ios-done
