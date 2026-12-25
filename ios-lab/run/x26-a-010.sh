export NOTES=1
. "$TOOLS/xcodegen.sh"
time bash "$TOOLS/build.sh"
bash "$TOOLS/go.sh" phone -i edge
xcrun simctl spawn "$(cat /tmp/phone.udid)" log show --style compact --last 4m --predicate 'eventMessage CONTAINS "KZE"' | cut -c1-30,60-260 | head -120
bash "$TOOLS/go.sh" phone edges handles hold
