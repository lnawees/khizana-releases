#!/bin/bash
# widget.sh [phone|pad]: the widgets' small program alone, from khizana's branch as it is now, put in the app on the simulator
set -e
G="$KZ/app/src-tauri/gen/apple"; cd "$KZ"
git fetch -q --depth=1 origin "${REF:-claude/project-thread-93b66l}"; git log -1 --format='khizana %h' FETCH_HEAD
for f in $(git ls-tree --name-only FETCH_HEAD app/ios/widgets/ | grep 'swift$'); do git show "FETCH_HEAD:$f" > "$G/widgets/$(basename "$f")"; done
cd "$G"
xcodebuild -project khizana.xcodeproj -target khizana_widgets -configuration release -sdk iphonesimulator ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=YES CODE_SIGN_IDENTITY=- CODE_SIGN_STYLE=Manual DEVELOPMENT_TEAM= PROVISIONING_PROFILE_SPECIFIER= SYMROOT=/tmp/wsym OBJROOT=/tmp/wobj build > /tmp/wbuild.log 2>&1 || { grep -E "error:|BUILD" /tmp/wbuild.log | cut -c1-200 | head; exit 1; }
A=$(cat /tmp/app.path); W="$A/PlugIns/KhizanaWidgets.appex"
codesign -d --entitlements /tmp/a.plist --xml "$A" 2>/dev/null; codesign -d --entitlements /tmp/w.plist --xml "$W" 2>/dev/null; ls -la /tmp/a.plist /tmp/w.plist
otool -l "$(find /tmp/wsym -path '*appex/KhizanaWidgets' -type f | head -1)" | grep -A2 "sectname __ent" | head -6   # (what a simulator's program asks of the system stands in it)
cp "$(find /tmp/wsym -path '*appex/KhizanaWidgets' -type f | head -1)" "$W/KhizanaWidgets"
codesign --force --sign - --entitlements /tmp/w.plist "$W"; codesign --force --sign - --entitlements /tmp/a.plist "$A"
xcrun simctl install "$(cat "/tmp/${1:-phone}.udid")" "$A"; echo "put in"; sleep 12
