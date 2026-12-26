# (the newest build on a clean iPad: as a new reader meets it, the messages, a turn while gliding, a backup)
for i in $(seq 400); do [ -f /tmp/lab/out/c-006/app.pieces ] && break; sleep 3; done
bash "$TOOLS/app.sh" take y26/c-006
xcrun simctl uninstall "$(cat /tmp/pad.udid)" org.khizanalibrary.app
bash "$TOOLS/go.sh" pad -i first news home reader turnglide slide mine
