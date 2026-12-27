A=$ANDROID_HOME/platform-tools/adb
timeout 20 $A shell 'dumpsys power | grep -E "mWakefulness=|mStayOn|Display Power"; settings get system screen_off_timeout; dumpsys battery | grep -E "powered|level"; uptime; top -b -n 1 -m 12 -o PID,%CPU,TIME+,ARGS | tail -12'
timeout 30 $A exec-out screencap -p > "$OUT/now.png"; timeout 20 $A logcat -d -t 3000 | grep -iE "chromium|print|pdf|hizana|cr_|Aw[A-Z]" | tail -40 | cut -c1-260
timeout 20 $A shell 'ls -la /data/data/org.khizanalibrary.app.test/files/saving /data/user/0/org.khizanalibrary.app.test/files 2>&1 | head -40'
P=$(timeout 20 $A shell 'ps -A -o PID,NAME | grep sandboxed_process | grep -i webview' | awk '{print $1}' | head -1); echo "renderer $P"; timeout 20 $A shell "top -H -b -n 1 -p $P -o TID,%CPU,TIME+,CMD | head -14"
