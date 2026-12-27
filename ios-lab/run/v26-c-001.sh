# main with the notifications of pull request 394 in it, as it will be once that is merged
export REF=claude/project-thread-scr2vo
time bash "$TOOLS/build.sh" > /tmp/build-c.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build-c.txt | head -20; tail -40 /tmp/build-c.txt; exit 1; }
grep khizana /tmp/build-c.txt | head -1; cat /tmp/app.path
bash "$TOOLS/app.sh" give
