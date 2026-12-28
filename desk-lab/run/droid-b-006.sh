# the copy whose second window comes in a new process, by way of one nobody sees (PLAT-10)
cd "$KZ"; time bash "$TOOLS/droid/build.sh" > /tmp/build6.txt 2>&1 || { grep -E "^e: |error(:|\[)|FAILED|Error" /tmp/build6.txt | head -30; tail -30 /tmp/build6.txt; exit 1; }
grep -E "^khizana|^w: " /tmp/build6.txt | head; sed -n 1,40p $(find "$KZ/app/src-tauri/gen/android/app/src/main/java" -name MainActivity.kt); ls -la /tmp/khizana.apk
grep -n "AgainActivity" "$KZ/app/src-tauri/gen/android/app/src/main/AndroidManifest.xml"
pkill -f bin/a-009; sleep 1; $ANDROID_HOME/platform-tools/adb install -r /tmp/khizana.apk
