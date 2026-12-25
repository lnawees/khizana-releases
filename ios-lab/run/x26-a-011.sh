export NOTES=1
. "$TOOLS/xcodegen.sh"
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1; tail -5 /tmp/build.txt; grep -E "error:|error\[|warning: unused" /tmp/build.txt | head
bash "$TOOLS/go.sh" phone -i edge
xcrun simctl spawn "$(cat /tmp/phone.udid)" log show --style compact --last 3m --predicate 'eventMessage CONTAINS "KZE"' | sed 's/^[^ ]* //' | cut -c1-200 | head -150
bash "$TOOLS/go.sh" phone edges handles hold
bash "$TOOLS/app.sh" give
