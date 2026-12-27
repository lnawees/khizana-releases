# is the copy that was tried the one with the mended Swift? (its new word `requiresMainThread` in the program, the ages of its pieces)
KZ=$(dirname "$(dirname "$(cat /tmp/app.path | sed 's#/app/src-tauri/.*##')")"); A=$(cat /tmp/app.path); I=$(xcrun simctl get_app_container booted org.khizanalibrary.app app)
R=${A%%/app/src-tauri/*}; grep -c "requiresMainThread" "$R/app/ios/plugin/ios/Sources/KhizanaPlugin.swift"; (cd "$R" && git log -1 --format='%h %s')
for f in "$A/Khizana" "$I/Khizana"; do ls -laT "$f"; echo "word: $(strings -a "$f" | grep -c requiresMainThread)"; done
find "$R" -name "libapp.a" -exec ls -laT {} \; ; find "$R/app" "$R/target" -name "libkhizana*ios*.a" -exec ls -laT {} \; 2>/dev/null | head; find "$R/app" "$R/target" -path "*swift-rs*" -name "*.a" -exec ls -laT {} \; 2>/dev/null | head
for f in $(find "$R" -name "*.a" -path "*swift-rs*" 2>/dev/null) $(find "$R" -name libapp.a); do echo "$f $(strings -a "$f" | grep -c requiresMainThread)"; done
grep -nE "Compiling|warning: khizana|Fresh" /tmp/build-3.txt | tail -20
