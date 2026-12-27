REF=e2adf102d9984c9ffec6a07d1ab79ca384489299 bash "$TOOLS/build.sh"
A=$(cat /tmp/app.path); plutil -p "$A/PlugIns/KhizanaWidgets.appex/Info.plist"
