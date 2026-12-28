#!/bin/bash
# The app for a simulator, from khizana's branch as it is now, with the lab's ear in its page.
. "$TOOLS/xcodegen.sh"
set -e
cd "$KZ"
git fetch -q --depth=1 origin "${REF:-claude/project-thread-n8bs41}"   # (REF: another branch of khizana)
git reset -q --hard FETCH_HEAD
# (MERGE: open pull requests put over it, as a test copy has them: MERGE="429 430")
if [ -n "$MERGE" ]; then
  git fetch -q --deepen=80 origin "${REF:-claude/project-thread-n8bs41}"
  for n in $MERGE; do git fetch -q --depth=120 origin "pull/$n/head"; git -c user.name=lab -c user.email=lab@localhost merge -q --no-edit -X theirs FETCH_HEAD; git log -1 --format="with $n: %h %s"; done
fi
git log -1 --format='khizana %h %s'
[ -z "$NOTES" ] || python3 "$TOOLS/notes.py" app/ios/plugin/ios/Sources/KhizanaPlugin.swift "$NOTES"
cd app
cp "$TOOLS/hook.js" ui/js/lab-hook.js
# (TRACE=1: what ios.js hears of the page's places, and what it does with it, among what the step `opening` writes down)
[ -z "$TRACE" ] || python3 - <<'P'
p = 'ui/js/ios.js'; s = open(p).read(); say = "window.__op?.push(`${Math.round(performance.now() - (window.__op0 || 0))} %s`);"
for f, w in (('function strayed() {', 'HEARD ${window.scrollY} put ${putAt} old ${old.map((o) => o.y + "@" + Math.round(o.t - (window.__op0 || 0))).join(",")}'), ('function wentFrom(y, anew) {', 'WENT ${y}>${window.scrollY}')):
    assert s.count(f) == 1, f; s = s.replace(f, f + ' ' + say % w)
open(p, 'w').write(s)
P
sed -i '' 's#<script type="module" src="js/app.js">#<script src="js/lab-hook.js"></script><script type="module" src="js/app.js">#' ui/index.html
[ "$(grep -c lab-hook ui/index.html)" = 1 ]
plutil -insert NSAppTransportSecurity -json '{"NSAllowsArbitraryLoads":true}' src-tauri/Info.ios.plist
{ [ -d node_modules/@tauri-apps/cli ] && { ! grep -q '"esbuild"' package.json || [ -d node_modules/esbuild ]; }; } || npm ci --no-audit --no-fund   # (a pull request laid over it may ask for one more)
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
