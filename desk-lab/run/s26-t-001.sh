# the bar by a finger: the iPhone, then the iPad
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
one() {
  U=$(cat /tmp/$1.udid); xcrun simctl install "$U" "$(cat /tmp/app.path)"
  xcrun simctl spawn "$U" defaults write com.apple.Accessibility ReduceMotionEnabled -int 0
  xcrun simctl launch "$U" org.khizanalibrary.app; sleep 15; xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2
  D="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)/Library/Application Support/Khizana"; ls "$D"; mkdir -p "$D"; rm -rf "$D"/library.sqlite* "$D/library.idx"
  cp "$DESK/rel/desk-lab/files/sel.sqlite" "$D/library.sqlite"
  bash "$TOOLS/go.sh" $1 sel selmore seltools
}
until [ -f /tmp/ready ]; do sleep 5; done; one phone
until [ -f /tmp/ready-pad ]; do sleep 5; done; one pad
