# the copy of the 1.1.1 commit, with the lab's ear in it
rm -f "$DESK/built"; export CARGO_TARGET_DIR="$KZ/target"; sudo xcode-select -s "$(ls -d /Applications/Xcode_26*.app | sort -V | tail -1)"
BUILD=1 bash "$TOOLS/mac/build.sh" && touch "$DESK/built"
