# the copy that opens again after its library moved (STO-5)
rm -f "$DESK/built"; export CARGO_TARGET_DIR="$KZ/target"
BUILD=1 bash "$TOOLS/mac/build.sh" && touch "$DESK/built"
