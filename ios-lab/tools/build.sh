#!/bin/bash
# The app for a simulator, from khizana's branch as it is now, with the lab's ear in its page. «first»: the project is made too.
set -e
cd "$KZ"
if [ "$1" != first ]; then
  git fetch -q --depth=1 origin claude/project-thread-6phqo4
  git reset -q --hard FETCH_HEAD
fi
git log -1 --format='khizana %h %s'
cd app
cp "$TOOLS/hook.js" ui/js/lab-hook.js
sed -i '' 's#<script type="module" src="js/app.js">#<script src="js/lab-hook.js"></script><script type="module" src="js/app.js">#' ui/index.html
grep -c lab-hook ui/index.html
plutil -insert NSAppTransportSecurity -json '{"NSAllowsArbitraryLoads":true}' src-tauri/Info.ios.plist
if [ "$1" = first ]; then
  npm ci --no-audit --no-fund
  npx tauri ios init --ci
fi
node ios/setup.mjs
export CARGO_TERM_COLOR=never
npx tauri ios build --target $([ "$(uname -m)" = arm64 ] && echo aarch64-sim || echo x86_64) --ci
ls src-tauri/gen/apple/build
APP=$(ls -td src-tauri/gen/apple/build/*/*.app | head -1)
echo "built $APP"
plutil -p "$APP/Info.plist"
du -sh "$APP"; ls -la "$APP"
echo "$KZ/app/$APP" > /tmp/app.path
