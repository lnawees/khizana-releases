# the page let go as a window goes; the PDF beside the text on the iPad's side: written on, its line drawn, a thumb on either side; the page under
# windows on its side; then what else changed with it
bash "$TOOLS/app.sh" take v26/c-005
bash "$TOOLS/go.sh" pad -i after beside
WIDE=1 bash "$TOOLS/go.sh" pad behind
bash "$TOOLS/go.sh" pad pdfwrite behind quick
