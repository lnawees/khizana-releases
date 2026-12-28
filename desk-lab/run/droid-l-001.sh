A=$ANDROID_HOME/platform-tools/adb
pgrep -fa 'mjs|adb|qemu' | cut -c1-160; uptime; nproc; free -m | head -2
timeout 20 $A devices; timeout 20 $A shell 'uptime; pidof org.khizanalibrary.app.test; dumpsys window | grep -E "mCurrentFocus|mFocusedApp" | head -3; top -b -n 1 -m 8 | tail -9'
timeout 30 $A exec-out screencap -p > "$OUT/now.png"; timeout 20 $A logcat -d -t 400 | grep -vE "GnssLocation|WifiHAL" | tail -60 | cut -c1-220
