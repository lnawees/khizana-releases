#!/bin/bash
# Khizana.app for this Mac from khizana's branch as it is now, in its sandbox, with the lab's ear in its page: $DESK/Khizana.app
set -e
cd "$KZ"
git fetch -q --depth=1 origin "${REF:-claude/project-thread-miel2a}"
git reset -q --hard FETCH_HEAD
git log -1 --format='khizana %h %s'
# (AFTER: a script that changes something of it first, for a trial of this lab alone)
[ -z "$AFTER" ] || python3 "$AFTER" "$KZ"
cd app
cp "$TOOLS/mac/hook.js" ui/js/lab-hook.js
sed -i '' 's#<script type="module" src="js/app.js">#<script src="js/lab-hook.js"></script><script type="module" src="js/app.js">#' ui/index.html
[ "$(grep -c lab-hook ui/index.html)" = 1 ]
[ -d node_modules/@tauri-apps/cli ] || npm ci --no-audit --no-fund
export CARGO_TERM_COLOR=never CARGO_PROFILE_RELEASE_CODEGEN_UNITS=16 CARGO_PROFILE_RELEASE_OPT_LEVEL=2
T=$(uname -m | sed 's/arm64/aarch64/')-apple-darwin
time npx tauri build --ci --no-sign --bundles app --target $T -c "{\"bundle\":{\"macOS\":{\"bundleVersion\":\"${BUILD:-1}\"}}}"
A="$KZ/target/$T/release/bundle/macos/Khizana.app"
[ -d "$A" ] || A="$KZ/app/src-tauri/target/$T/release/bundle/macos/Khizana.app"
# (one app folder for each build: khizana 1, 2 …)
B="$DESK/app-${BUILD:-1}"; mkdir -p "$B"; ditto "$A" "$B/Khizana.app"
A="$B/Khizana.app"
# (the lab's ear speaks http with this Mac itself)
plutil -insert NSAppTransportSecurity -json '{"NSAllowsLocalNetworking":true,"NSAllowsArbitraryLoads":true}' "$A/Contents/Info.plist"
codesign --force --sign - --entitlements macos/Khizana.entitlements "$A"
codesign -d --entitlements - "$A" 2>&1 | tail -20
plutil -p "$A/Contents/Info.plist"; find "$A" -type f | head -40; du -sh "$A"
echo "$A" > "$DESK/app.path"
