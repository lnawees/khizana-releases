# the test copy for the emulator
time bash "$TOOLS/droid/build.sh" > /tmp/build-1.txt 2>&1 || { grep -E "error|e: file" /tmp/build-1.txt | head -20; tail -40 /tmp/build-1.txt; exit 1; }
grep -E "^khizana|^w: file.*Khizana" /tmp/build-1.txt | head; tail -3 /tmp/build-1.txt
