# WID-6: Khizana with the search's box, built again on this Mac, and the search pressed on the desktop
shot() { for t in 1 2 3; do screencapture -x -t jpg "$OUT/$1.jpg" && break; sleep 1; done; sleep .3; }
hide() { osascript -e 'tell application "System Events" to set visible of process "Khizana" to false'; sleep 2; }
cd "$KZ"; git fetch -q --depth=1 origin claude/project-thread-93b66l; git reset -q --hard FETCH_HEAD; git log -1 --format="khizana %h"
cd app; npm ci --no-audit --no-fund 2>&1 | tail -1
export CARGO_TERM_COLOR=never; time npx tauri build --ci --no-sign --bundles app 2>&1 | grep -v "Compiling\|Downloaded" | tail -5
APP="$KZ/target/release/bundle/macos/Khizana.app"
codesign --force --sign - --entitlements macos/widgets.entitlements "$APP/Contents/PlugIns/KhizanaWidgets.appex" && codesign --force --sign - --entitlements macos/Khizana.entitlements "$APP" && codesign --verify --deep --strict "$APP" && echo sealed
pkill -x Khizana; sleep 2; rm -rf /Applications/Khizana.app; ditto "$APP" /Applications/Khizana.app; /System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f /Applications/Khizana.app
sleep 4; shot 0-desk
/tmp/hand click 540 440; sleep 15; shot 1-search-closed
/tmp/hand text "الصلاة"; sleep 4; shot 2-typed
/tmp/hand key esc; hide; /tmp/hand click 548 510; sleep 6; shot 3-tool
hide; /tmp/hand click 540 440; sleep 5; shot 4-search-over-tool
