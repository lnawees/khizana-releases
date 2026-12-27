# The Mac that has the simulators builds Khizana for itself, once they are done
for i in $(seq 900); do [ -f /tmp/lab/out/try-11/exit.txt ] && break; sleep 3; done
for u in $(xcrun simctl list devices booted | grep -oE "[0-9A-F-]{36}"); do xcrun simctl shutdown $u; done; cd "$KZ"; git fetch -q --depth=1 origin main; git reset -q --hard FETCH_HEAD; git log -1 --format="khizana %h"
# Khizana for this Mac alone, sealed as the store's copy is
cd "$KZ/app"; npm ci --no-audit --no-fund 2>&1 | tail -2
export CARGO_TERM_COLOR=never; time npx tauri build --ci --no-sign --bundles app 2>&1 | grep -v "Compiling\|Downloaded" | tail -40
APP="$KZ/target/release/bundle/macos/Khizana.app"; ls -R "$APP/Contents" | head -60; du -sh "$APP"
codesign --force --sign - --entitlements macos/widgets.entitlements "$APP/Contents/PlugIns/KhizanaWidgets.appex" && codesign --force --sign - --entitlements macos/Khizana.entitlements "$APP" && codesign --verify --deep --strict -v "$APP"
echo "$APP" > /tmp/mac-app.path
