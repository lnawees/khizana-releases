# the copy whose window stays when the phone's settings change; what its manifest says of it
cd "$KZ"; time bash "$TOOLS/droid/build.sh" > /tmp/build4.txt 2>&1 || { grep -E "^e: |error(:|\[)|FAILED|Error" /tmp/build4.txt | head -30; tail -30 /tmp/build4.txt; exit 1; }
grep -E "^khizana|^w: " /tmp/build4.txt | head; grep -n "configChanges" "$KZ/app/src-tauri/gen/android/app/src/main/AndroidManifest.xml"; ls -la /tmp/khizana.apk
