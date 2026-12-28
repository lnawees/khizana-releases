A=$ANDROID_HOME/platform-tools/adb
$A logcat -d -v time 2>/dev/null | grep -E "12-27 18:57:(0[5-9]|1[0-9]|2[0-9])" | grep -iE "hizana|ActivityTaskManager|ActivityManager|WindowManager|am_|AndroidRuntime|libc|DEBUG|tauri|Rust" | grep -vE "Chromium|chromium|BtGatt|GoogleInput" | cut -c1-330 | head -90
