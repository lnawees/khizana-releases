# Khizana for this Mac from khizana's branch as it is now, its widgets in it, in its sandbox
sw_vers; uname -m; sysctl -n hw.model hw.ncpu; xcodebuild -version
export CARGO_TARGET_DIR="$KZ/target"
BUILD=1 bash "$TOOLS/mac/build.sh"
touch "$DESK/built"
