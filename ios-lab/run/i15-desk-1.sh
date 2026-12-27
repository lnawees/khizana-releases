# Khizana for this Mac alone, sealed as the store's copy is
for i in $(seq 100); do [ -f /tmp/lab/out/check-1/exit.txt ] && break; sleep 3; done
cd "$KZ/app"; npm ci --no-audit --no-fund 2>&1 | tail -2
export CARGO_TERM_COLOR=never; time npx tauri build --ci --no-sign --bundles app 2>&1 | grep -v "Compiling\|Downloaded" | tail -40
APP="$KZ/target/release/bundle/macos/Khizana.app"; ls -R "$APP/Contents" | head -60; du -sh "$APP"
codesign --force --sign - --entitlements macos/widgets.entitlements "$APP/Contents/PlugIns/KhizanaWidgets.appex" && codesign --force --sign - --entitlements macos/Khizana.entitlements "$APP" && codesign --verify --deep --strict -v "$APP"
echo "$APP" > /tmp/mac-app.path
