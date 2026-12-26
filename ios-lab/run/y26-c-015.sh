# the handles of a held verse, «تعليقات أخرى» after its sign
export NOTES=size
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; bash "$TOOLS/app.sh" give
