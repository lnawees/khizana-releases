# (does it build with Xcode 27?)
export NOTES=size
P=$(cat /tmp/app.path)
time bash "$TOOLS/build.sh" > /tmp/build-b.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-b.txt | head -20; tail -40 /tmp/build-b.txt; echo "$P" > /tmp/app.path; exit 1; }
grep khizana /tmp/build-b.txt | head -2; tail -3 /tmp/build-b.txt
bash "$TOOLS/app.sh" give
