A=$ANDROID_HOME/platform-tools/adb
echo "== Khizana's own lines as it was put away and opened again"
$A logcat -d -v threadtime 2>/dev/null | grep -E "12-27 18:57:1[2-5]" | grep -E " 20681 | 20954 " | cut -c1-260 | head -120
echo "== the ends of its processes, all of them"
$A logcat -d -v time 2>/dev/null | grep -E "Process org.khizanalibrary[^ ]* \(pid|Killing [0-9]+:org.khiz|FORTIFY|Fatal signal|am_crash|Destroy timeout" | cut -c1-200 | tail -60
echo "== crashes the system kept"
$A shell dumpsys dropbox 2>/dev/null | grep -iE "crash|anr" | tail -30
$A shell dumpsys activity exit-info org.khizanalibrary.app.test 2>/dev/null | grep -E "timestamp|reason|subreason|status|description" | head -90
