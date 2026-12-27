# where a line begun by «Enter» stands; then with the Arabic keyboard first
bash "$TOOLS/go.sh" phone enterlog
xcrun simctl spawn "$(cat /tmp/phone.udid)" defaults read .GlobalPreferences AppleKeyboards
uptime
