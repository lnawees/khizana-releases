xcrun simctl list runtimes | tail -9; xcodebuild -version; df -h / | tail -1
bash "$TOOLS/wda.sh"
xcrun simctl create "Small" "iPhone SE (3rd generation)" | tail -1
bash "$TOOLS/boot.sh" phone "Small" || bash "$TOOLS/boot.sh" phone "iPhone SE (3rd generation)"
until [ -s /tmp/app.path ]; do sleep 5; done
time bash "$TOOLS/go.sh" phone -i first home pages reader slide looks wins sheets keys inside
