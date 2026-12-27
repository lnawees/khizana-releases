# (again: two parts of the build were at one folder at the same moment) the copy whose second window comes in a new process (PLAT-10)
cd "$KZ"; time bash "$TOOLS/droid/build.sh" > /tmp/build9.txt 2>&1 || { grep -E "^e: |error(:|\[)|FAILED|Error" /tmp/build9.txt | head -30; tail -30 /tmp/build9.txt; exit 1; }
grep -E "^khizana|^w: " /tmp/build9.txt | head; sed -n 1,40p $(find "$KZ/app/src-tauri/gen/android/app/src/main/java" -name MainActivity.kt); ls -la /tmp/khizana.apk
grep -n "AgainActivity" "$KZ/app/src-tauri/gen/android/app/src/main/AndroidManifest.xml"
pkill -f bin/a-010; sleep 1; $ANDROID_HOME/platform-tools/adb install -r /tmp/khizana.apk
