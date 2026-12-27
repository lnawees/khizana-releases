# «صفحة كاملة» with whole lines on iOS 16
export NOTES=size
rm -f /tmp/ready-11
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -2; tail -3 /tmp/build-c.txt; echo "ready"; touch /tmp/ready-11
