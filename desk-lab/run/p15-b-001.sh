# Khizana for this Mac from khizana's branch as it is now, its widgets in it, in its sandbox
sw_vers; uname -m; sysctl -n hw.model hw.ncpu; ls -d /Applications/Xcode*.app
X=$(ls -d /Applications/Xcode_26*.app 2>/dev/null | sort -V | tail -1); [ -z "$X" ] || sudo xcode-select -s "$X"; xcodebuild -version
export CARGO_TARGET_DIR="$KZ/target"
BUILD=1 bash "$TOOLS/mac/build.sh"
touch "$DESK/built"
