export CARGO_TARGET_DIR="$KZ/target"
until [ -f "$DESK/built" ]; do sleep 3; done
REF=claude/project-thread-13yx68 BUILD=3 bash "$TOOLS/mac/build.sh" && touch "$DESK/built-3"
