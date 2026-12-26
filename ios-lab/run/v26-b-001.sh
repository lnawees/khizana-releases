# an iPhone with iOS 26.5 on a Mac of its own: where a tap soon after typing goes
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/app.sh" take w26/c-004
bash "$TOOLS/go.sh" phone -i first lost3
