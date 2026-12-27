REF=03bcee491561489499095b7be8e98e0864e90c73 bash "$TOOLS/build.sh"
A=$(cat /tmp/app.path); plutil -p "$A/PlugIns/KhizanaWidgets.appex/Info.plist"
