# the iPhone with the build that is to be merged
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/app.sh" take u26/c-001
bash "$TOOLS/go.sh" phone -i first shift dbl pdfwrite held quick after dblmac idle start
