# the test copy again, with the camera's button and the coming back to what stood open; once the walk is over (it wants the machine for itself)
until [ -f "$DESK/a-002/exit.txt" ]; do sleep 3; done
rm -f /tmp/khizana.apk
time bash "$TOOLS/droid/build.sh" > /tmp/build-2.txt 2>&1 || { grep -E "error|e: file" /tmp/build-2.txt | head -20; tail -40 /tmp/build-2.txt; exit 1; }
grep -E "^khizana|^w: file.*Khizana" /tmp/build-2.txt | head; tail -3 /tmp/build-2.txt
