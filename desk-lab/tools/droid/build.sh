#!/bin/bash
# Khizana's test copy for an emulator's processor, from khizana's branch as it is now: /tmp/khizana.apk
set -e
cd "$KZ"
git fetch -q --depth=1 origin "${REF:-claude/project-thread-miel2a}"
git reset -q --hard FETCH_HEAD
git log -1 --format='khizana %h %s'
cd app
node -e '
  const fs = require("fs"), f = "src-tauri/tauri.conf.json", c = JSON.parse(fs.readFileSync(f, "utf8"));
  c.version = "9.0.0-test.1"; c.productName = "Khizana Test"; c.mainBinaryName = "KhizanaTest"; c.identifier = "org.khizanalibrary.app.test";
  c.app.windows[0].title = "خزانة — نسخة المطوّر"; c.bundle.android = { ...(c.bundle.android || {}), versionCode: 1 };
  fs.writeFileSync(f, JSON.stringify(c, null, 2));'
export NDK_HOME="$ANDROID_NDK_LATEST_HOME" CARGO_TERM_COLOR=never
[ -d node_modules/@tauri-apps/cli ] || npm ci --no-audit --no-fund
rm -rf src-tauri/gen/android
npx tauri android init --ci > /tmp/init.txt 2>&1 || { tail -30 /tmp/init.txt; exit 1; }
npx tauri icon android/icon.json > /dev/null
node android/setup.mjs
time npx tauri android build --apk --target x86_64
B=$(ls -d $ANDROID_HOME/build-tools/* | sort -V | tail -1)
[ -f /tmp/k.jks ] || keytool -genkeypair -keystore /tmp/k.jks -storepass android -keypass android -alias k -keyalg RSA -validity 9999 -dname CN=k
$B/zipalign -f -p 4 $(ls src-tauri/gen/android/app/build/outputs/apk/universal/release/*.apk | head -1) /tmp/a.apk
$B/apksigner sign --ks /tmp/k.jks --ks-pass pass:android --out /tmp/khizana.apk /tmp/a.apk
ls -la /tmp/khizana.apk
