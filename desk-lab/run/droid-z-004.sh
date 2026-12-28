# what Android told while Khizana, opened again one second after being swiped away, did not stay (a-009)
A=$ANDROID_HOME/platform-tools/adb
$A logcat -d -b main,system,events,crash -v time 2>/dev/null | grep -E "12-27 19:19:(0[4-9]|1[0-9]|2[0-4])" | grep -iE "khizana|am_|wm_|ActivityTaskManager|ActivityManager|AndroidRuntime|Zygote|libc" | grep -vE "am_pss|am_cpu|am_wtf|am_compact|am_freeze|am_unfreeze|gms" | cut -c1-260 | head -260
$A shell dumpsys activity exit-info org.khizanalibrary.app.test 2>/dev/null | grep -E "timestamp|reason|status|description" | head -40
