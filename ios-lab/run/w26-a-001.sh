export NOTES=1
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1 || { tail -40 /tmp/build.txt; exit 1; }
grep khizana /tmp/build.txt | head -2; tail -3 /tmp/build.txt
bash "$TOOLS/app.sh" give
bash "$TOOLS/wda.sh"
xcrun simctl list devices available | grep -i "SE\|Pro Max" | head
id=$(xcrun simctl create "Small" "iPhone SE (3rd generation)" 2>/dev/null | tail -1); echo "small: $id"
bash "$TOOLS/boot.sh" phone "iPhone SE (3rd generation)" 26.5 || bash "$TOOLS/boot.sh" phone "Small" 26.5
time bash "$TOOLS/go.sh" phone -i first home pages reader slide looks wins sheets
