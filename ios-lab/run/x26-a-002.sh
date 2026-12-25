# the device's own build, unsigned: does it compile, and what is in it
. "$TOOLS/xcodegen.sh"
cd "$KZ/app"
export CARGO_TERM_COLOR=never
time npx tauri ios build --target aarch64 --no-sign --archive-only --ci --build-number 1
find src-tauri/gen/apple/build -maxdepth 4 | head -40
A=$(ls -td src-tauri/gen/apple/build/*.xcarchive src-tauri/gen/apple/build/*/*.xcarchive 2>/dev/null | head -1)
P="$A/Products/Applications/Khizana.app"
ls -la "$P"; du -sh "$P"; plutil -p "$P/Info.plist"; lipo -info "$P/Khizana"; otool -L "$P/Khizana"; codesign -d --entitlements - "$P" 2>&1 | head -20
cat src-tauri/gen/apple/khizana_iOS/khizana_iOS.entitlements
