# Khizana for this Mac from khizana's branch as it is now, in its sandbox
sw_vers; uname -m; sysctl -n hw.ncpu; xcodebuild -version
export CARGO_TARGET_DIR="$KZ/target"
BUILD=1 bash "$TOOLS/mac/build.sh" > "$DESK/build.txt" 2>&1 || { grep -E "error(:|\[)|fatal" "$DESK/build.txt" | head; tail -5 "$DESK/build.txt"; exit 1; }
grep -E "^khizana" "$DESK/build.txt"; cat "$DESK/app.path"; touch "$DESK/built"
