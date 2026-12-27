export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -2; tail -3 /tmp/build-a.txt
bash "$TOOLS/app.sh" give
# (an iPhone beside the iPad: the newest app on it)
bash "$TOOLS/boot.sh" phone "iPhone 17"
bash "$TOOLS/go.sh" phone -i slip behind first home pages reader turn slide zoom handles
bash "$TOOLS/go.sh" phone sheets keys inside press looks pdf wins picker killed
