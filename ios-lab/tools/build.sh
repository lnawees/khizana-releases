#!/bin/bash
# The app for a simulator, from khizana's branch as it is now, with the lab's ear in its page.
. "$TOOLS/xcodegen.sh"
set -e
cd "$KZ"
git fetch -q --depth=1 origin "${REF:-claude/project-thread-6phqo4}"   # (REF: another branch of khizana)
git reset -q --hard FETCH_HEAD
git log -1 --format='khizana %h %s'
[ -z "$NOTES" ] || python3 "$TOOLS/notes.py" app/ios/plugin/ios/Sources/KhizanaPlugin.swift "$NOTES"
cd app
cp "$TOOLS/hook.js" ui/js/lab-hook.js
sed -i '' 's#<script type="module" src="js/app.js">#<script src="js/lab-hook.js"></script><script type="module" src="js/app.js">#' ui/index.html
[ "$(grep -c lab-hook ui/index.html)" = 1 ]
plutil -insert NSAppTransportSecurity -json '{"NSAllowsArbitraryLoads":true}' src-tauri/Info.ios.plist
[ -d node_modules/@tauri-apps/cli ] || npm ci --no-audit --no-fund
[ -d src-tauri/gen/apple/khizana.xcodeproj ] || npx tauri ios init --ci
node ios/setup.mjs
export CARGO_TERM_COLOR=never
if [ "$(uname -m)" = arm64 ]; then
  npx tauri ios build --target aarch64-sim --ci
  APP="$PWD/$(ls -td src-tauri/gen/apple/build/*/*.app | head -1)"
else
  # (for an Intel simulator Tauri goes on to an archive after the app is made, which has no signature here)
  npx tauri ios build --target x86_64 --ci || true
  APP=$(ls -td ~/Library/Developer/Xcode/DerivedData/khizana-*/Build/Products/release-iphonesimulator/Khizana.app | head -1)
fi
echo "built $APP"
plutil -p "$APP/Info.plist"
du -sh "$APP"; ls -la "$APP"
echo "$APP" > /tmp/app.path
