# WID-8: the Mac's widgets alone: their own small program, and the door Khizana tells them by, made before the whole app is
cd "$KZ"; git fetch -q --depth=1 origin claude/project-thread-93b66l; git reset -q --hard FETCH_HEAD; git log -1 --format='khizana %h'
cd app; time bash macos/widgets.sh; codesign -dv --entitlements - macos/made/KhizanaWidgets.appex 2>&1 | head -30; ls -la macos/made/KhizanaWidgets.appex/Contents/*
for a in arm64 x86_64; do xcrun --sdk macosx swiftc -emit-library -static -parse-as-library -O -module-name KhizanaWidgetDoor -target $a-apple-macosx13.3 -o /tmp/door-$a.a macos/WidgetDoor.swift ios/plugin/ios/Sources/WidgetKeep.swift && nm /tmp/door-$a.a | grep "T _kz"; done
# (the iPhone's side uses the same file)
xcrun --sdk iphoneos swiftc -typecheck -parse-as-library -target arm64-apple-ios16.4 -sdk "$(xcrun --sdk iphoneos --show-sdk-path)" ios/plugin/ios/Sources/WidgetKeep.swift && echo "fits an iPhone"
