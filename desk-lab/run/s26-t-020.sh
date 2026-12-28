# the app anew with the cure of the empty page, and that page again on the iPad; then the sign
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/build.sh" > /tmp/build-20.txt 2>&1 || { grep -E "error(:|\[)|fatal" /tmp/build-20.txt | head; tail -5 /tmp/build-20.txt; exit 1; }; grep -E "^khizana" /tmp/build-20.txt
U=$(cat /tmp/pad.udid); xcrun simctl terminate "$U" org.khizanalibrary.app 2>/dev/null; xcrun simctl install "$U" "$(cat /tmp/app.path)"
bash "$TOOLS/go.sh" pad blank2 blank3 sign | grep -v '^2[0-9]:'
