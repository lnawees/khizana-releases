xcrun simctl list runtimes | tail -9; xcodebuild -version; df -h / | tail -1
xcrun simctl list devicetypes | grep -iE "iphone|ipad" | tail -40
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" pad "iPad mini (A17 Pro)"
until [ -s /tmp/app.path ]; do sleep 5; done
time bash "$TOOLS/go.sh" pad -i first home turn sideways pages reader sheets wins looks
