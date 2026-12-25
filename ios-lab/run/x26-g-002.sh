A="$(cat /tmp/app.path)"; echo "$A"; plutil -p "$A/Info.plist" | grep -A14 URLTypes
U=$(cat /tmp/phone.udid)
I=$(xcrun simctl get_app_container "$U" org.khizanalibrary.app app); plutil -p "$I/Info.plist" | grep -A10 URLTypes
for u in khizana://book/10004 "khizana://book/31/1/20"; do echo "== $u"; xcrun simctl openurl "$U" "$u"; echo "exit $?"; sleep 4; done
xcrun simctl io "$U" screenshot --type=jpeg "$OUT/after.jpg"
grep -n "khizana" "$KZ/app/src-tauri/gen/apple/khizana_iOS/Info.plist" | head
