# the test copy again: the edge by the page's own style, the widgets of main with it
rm -f /tmp/khizana.apk
time bash "$TOOLS/droid/build.sh" > /tmp/build-3.txt 2>&1 || { grep -E "error|e: file" /tmp/build-3.txt | head -20; tail -40 /tmp/build-3.txt; exit 1; }
grep -E "^khizana|^w: file.*Khizana" /tmp/build-3.txt | head; tail -3 /tmp/build-3.txt
