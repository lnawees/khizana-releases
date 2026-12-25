. "$TOOLS/xcodegen.sh"
time bash "$TOOLS/build.sh"
bash "$TOOLS/wda.sh"
bash "$TOOLS/boot.sh" phone "iPhone 17 Pro" 26.5
time bash "$TOOLS/go.sh" phone -i tap tap home reader
