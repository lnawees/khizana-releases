# The same walk on a system that asks about its own slow programs
A=$ANDROID_HOME/platform-tools/adb
$A shell 'pm clear org.khizanalibrary.app.test; pm grant org.khizanalibrary.app.test android.permission.POST_NOTIFICATIONS; pm disable-user --user 0 com.google.android.apps.wellbeing; settings put secure user_setup_complete 1' ; bash "$TOOLS/droid/seed.sh" > /dev/null
export OUT; node "$TOOLS/droid/files.mjs"
$A logcat -d -t 6000 2>/dev/null | grep -E "AndroidRuntime|FATAL|hizana" | tail -40 > "$OUT/logcat.txt"; true
