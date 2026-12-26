# the soft shadow of a little cover as one small picture laid around it
uptime
xcrun simctl bootstatus "$(cat /tmp/phone.udid)" -b | tail -n 1
LOOK=1 VIEWS='list|pictures list|pictures covers|covers' SET=edge bash "$TOOLS/go.sh" phone -i scrollcost
uptime
touch /tmp/phone-done5
