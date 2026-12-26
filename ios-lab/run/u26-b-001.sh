# the iPad with the build that is to be merged: the pages as they come, the PDF beside the text, written on, two quick taps, a flick after a window
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh"; bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5
bash "$TOOLS/app.sh" take u26/c-001
bash "$TOOLS/go.sh" pad -i first shift dbl beside pdfwrite after quick dblmac
