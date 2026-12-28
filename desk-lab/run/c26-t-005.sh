# the sign on the cover of a tool, answers late
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/go.sh" phone sign | grep -v "^2[0-9]:"
