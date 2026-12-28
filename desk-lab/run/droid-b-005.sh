# the copy that ends with its window at once, and makes a second one in a new process (PLAT-10)
cd "$KZ"; time bash "$TOOLS/droid/build.sh" > /tmp/build5.txt 2>&1 || { grep -E "^e: |error(:|\[)|FAILED|Error" /tmp/build5.txt | head -30; tail -30 /tmp/build5.txt; exit 1; }
grep -E "^khizana|^w: " /tmp/build5.txt | head; sed -n 1,40p $(find "$KZ/app/src-tauri/gen/android/app/src/main/java" -name MainActivity.kt); ls -la /tmp/khizana.apk
unzip -o -q /tmp/khizana.apk 'classes*.dex' -d /tmp/dex; grep -c "Lorg/khizanalibrary/app/android/Program;" /tmp/dex/classes*.dex
$ANDROID_HOME/platform-tools/adb install -r /tmp/khizana.apk
