export NOTES=1
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1 || { tail -40 /tmp/build.txt; exit 1; }
grep khizana /tmp/build.txt | head -2; tail -3 /tmp/build.txt; grep -E "error:|error\[|warning: unused" /tmp/build.txt | head
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" phone -i twice atlog flow
bash "$TOOLS/go.sh" phone filmedge press tick
bash "$TOOLS/go.sh" phone film
