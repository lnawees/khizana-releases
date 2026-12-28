# The walk again on the new copy: a folder, a book as PDF, 650 pages, results, sources, text; then nothing left behind
until [ -f "$DESK/out/k-005/exit.txt" ]; do sleep 1; done
A=$ANDROID_HOME/platform-tools/adb
$A install -r /tmp/khizana.apk
$A shell 'pm clear org.khizanalibrary.app.test; pm clear com.google.android.documentsui; pm grant org.khizanalibrary.app.test android.permission.POST_NOTIFICATIONS; pm disable-user --user 0 com.google.android.apps.wellbeing; settings put secure user_setup_complete 1' ; bash "$TOOLS/droid/seed.sh" > /dev/null
$A logcat -c; export OUT; node "$TOOLS/droid/files.mjs"
$A logcat -d -t 6000 2>/dev/null | grep -E "AndroidRuntime|FATAL|hizana" | tail -40 > "$OUT/logcat.txt"; true
