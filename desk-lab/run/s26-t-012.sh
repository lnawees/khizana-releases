# a book opened where the mushaf stood
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/go.sh" pad blank2 | grep -v "^2[0-9]:"
