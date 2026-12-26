export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build-a.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-a.txt | head -20; tail -40 /tmp/build-a.txt; exit 1; }
grep khizana /tmp/build-a.txt | head -2; tail -3 /tmp/build-a.txt
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" pad -i turnglide turn mine
