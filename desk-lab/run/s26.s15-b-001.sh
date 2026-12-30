sw_vers; uname -m
export CARGO_TARGET_DIR="$KZ/target"
REF=main BUILD=1 bash "$TOOLS/mac/build.sh" && touch "$DESK/built"
