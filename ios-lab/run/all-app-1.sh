bash "$TOOLS/build.sh"
A=$(cat /tmp/app.path); ls -la "$A/PlugIns"; plutil -p "$A/PlugIns/KhizanaWidgets.appex/Info.plist"; ls "$A/PlugIns/KhizanaWidgets.appex"
for x in "$A" "$A/PlugIns/KhizanaWidgets.appex"; do codesign -dv --entitlements - "$x" 2>&1 | head -30; done
