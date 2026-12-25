export NOTES=1
. "$TOOLS/xcodegen.sh"
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1; tail -3 /tmp/build.txt; grep -E "error:|error\[|warning: unused" /tmp/build.txt | head
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" phone -i flow
bash "$TOOLS/go.sh" phone film
