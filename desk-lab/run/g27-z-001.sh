# macOS 27: what this machine is, and build 40 on it: khizana's branch as it is (PLAT-19 in it)
sw_vers; uname -m; sysctl -n hw.model hw.ncpu hw.memsize; xcodebuild -version; xcrun --sdk macosx --show-sdk-version; ls /Applications | grep -i -E "xcode|safari"; defaults read /Applications/Safari.app/Contents/Info CFBundleShortVersionString; csrutil status
defaults write com.apple.universalaccess reduceMotion -bool false; defaults write com.apple.Accessibility ReduceMotionEnabled -int 0
BUILD=40 bash "$TOOLS/mac/build.sh"
A="$DESK/app-40/Khizana.app"; vtool -show-build "$A/Contents/MacOS/Khizana" | head -12
# as mac.yml makes it, with Xcode 26: a program says which system's kit it was made with, and macOS 27 treats it by that
mkdir -p "$DESK/app-41"; ditto "$A" "$DESK/app-41/Khizana.app"; B="$DESK/app-41/Khizana.app"
vtool -set-build-version macos 13.3 26.4 -replace -output "$B/Contents/MacOS/Khizana.new" "$B/Contents/MacOS/Khizana" && mv "$B/Contents/MacOS/Khizana.new" "$B/Contents/MacOS/Khizana" && chmod +x "$B/Contents/MacOS/Khizana"
plutil -replace CFBundleVersion -string 41 "$B/Contents/Info.plist"
codesign --force --sign - --entitlements "$KZ/app/macos/Khizana.entitlements" "$B"; codesign --verify --verbose=1 "$B"; vtool -show-build "$B/Contents/MacOS/Khizana" | head -12
echo "$B" > "$DESK/app.path"; touch "$DESK/built-40"
