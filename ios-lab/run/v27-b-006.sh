# the same on an iPhone
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone -i first home longs liststay reader sheets wins pdf pdfzoom
SEED=922 COUNT=140 bash "$TOOLS/go.sh" phone monkey
uptime
