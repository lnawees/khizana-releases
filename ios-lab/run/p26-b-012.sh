# the same build on an iPad with iOS 26.5
bash "$TOOLS/app.sh" take w26/c-005
WAYS=shelf,welcome bash "$TOOLS/go.sh" pad -i lost2
bash "$TOOLS/go.sh" pad boxes keys sheets
