bash "$TOOLS/build.sh"
A=$(cat /tmp/app.path); plutil -p "$A/PlugIns/KhizanaWidgets.appex/Info.plist"
