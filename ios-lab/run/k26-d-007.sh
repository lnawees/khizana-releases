export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build-d.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-d.txt | head -20; tail -40 /tmp/build-d.txt; exit 1; }
grep khizana /tmp/build-d.txt | head -2; tail -3 /tmp/build-d.txt; echo "ready"; touch /tmp/ready-7
