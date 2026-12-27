# a box over the keyboard as the page is laid out anew; and the app tells of every finger it hears of
export NOTES=touch
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path; touch /tmp/ready-4
bash "$TOOLS/app.sh" give
