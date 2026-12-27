. "$TOOLS/mac/mac.sh"
# macOS 27: khizana's branch with the three buttons put right after the whole screen (PR 420): build 42, made to look like Xcode 26's, and drawn by the GPU process on this machine
for i in $(seq 200); do [ -e "$DESK/out/h-018/exit.txt" ] && break; [ -e "$DESK/out/h-017/exit.txt" ] && [ ! -e "$DESK/out/h-018" ] && break; sleep 2; done
BUILD=42 bash "$TOOLS/mac/build.sh" 2>&1 | grep -v -E "^ +(Compiling|Checking|Downloaded)|warning" | tail -25
A="$DESK/app-42/Khizana.app"; M="$A/Contents/MacOS/Khizana"
vtool -set-build-version macos 13.3 26.4 -replace -output "$M.new" "$M" && mv "$M.new" "$M" && chmod +x "$M"
mkdir -p "$A/Contents/Frameworks"; cp "$DESK/gpu.dylib" "$A/Contents/Frameworks/gpu.dylib"; codesign --force --sign - "$A/Contents/Frameworks/gpu.dylib"
plutil -insert LSEnvironment -json "{\"DYLD_INSERT_LIBRARIES\": \"$A/Contents/Frameworks/gpu.dylib\"}" "$A/Contents/Info.plist"
codesign --force --sign - --entitlements "$KZ/app/macos/Khizana.entitlements" "$A"; codesign --verify --verbose=1 "$A" 2>&1 | tail -1
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$A"
cat "$DESK/app-41/Khizana.app/Contents/Info.plist" | grep -c DYLD; echo "$DESK/app-41/Khizana.app" > "$DESK/app.path"; touch "$DESK/built-42"; date -u +%T
