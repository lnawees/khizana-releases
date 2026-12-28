# the sign on what was tapped, answers late
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/go.sh" pad sign | grep -v "^2[0-9]:"
