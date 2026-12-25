. "$TOOLS/xcodegen.sh"
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/app.sh" take x26/b-001
time bash "$TOOLS/go.sh" pad -i first home turn
