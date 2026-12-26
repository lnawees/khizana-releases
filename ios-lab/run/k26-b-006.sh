# (the one picture this slow Mac had no time for)
xcrun simctl spawn "$(cat /tmp/phone.udid)" true; uptime
ONLY=kifaya bash "$TOOLS/go.sh" phone store
