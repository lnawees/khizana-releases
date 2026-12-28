# Saving left without a place, and the long book through the window of Khizana (files.mjs as it is mended)
until [ -f "$DESK/out/a-007/exit.txt" ]; do sleep 1; done
A=$ANDROID_HOME/platform-tools/adb; $A shell 'am force-stop org.khizanalibrary.app.test; rm -rf /sdcard/Documents/*; pm clear com.google.android.documentsui'; export OUT
sed -E "/^await step\('(the folder|three volumes|one volume|the results|the sources|a book as PDF)/,/^\}\);/d" "$TOOLS/droid/files.mjs" > "$TOOLS/droid/files-l.mjs"; grep -n "^await step" "$TOOLS/droid/files-l.mjs" | cut -c1-90; node "$TOOLS/droid/files-l.mjs"
