# (the window of القراءات from edge to edge)
until [ -f /tmp/ready-7 ]; do sleep 5; done
xcrun simctl install "$(cat /tmp/phone.udid)" "$(cat /tmp/app.path)"
ONLY=qiraat bash "$TOOLS/go.sh" phone store
