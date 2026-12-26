# an iPhone with iOS 26.5 on a Mac of its own, with the last build: every walk again
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/app.sh" take w26/c-005
WAYS=shelf,welcome bash "$TOOLS/go.sh" phone -i first lost2 home pages reader slide zoom
