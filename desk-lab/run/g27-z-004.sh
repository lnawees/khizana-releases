. "$TOOLS/mac/mac.sh"
# macOS 27 on this virtual machine: WebKit draws a page's content only when it does so in its GPU process («UseGPUProcessForDOMRenderingEnabled», off here by itself). Turned on for
# Khizana from outside, for this machine alone: by a default, or by a small library put into the trial copy
down
defaults write plain WebKitDebugUseGPUProcessForDOMRenderingEnabled -bool true
("$DESK/plain" > /dev/null 2>&1 & echo $! > "$DESK/plain.pid"); sleep 5; screencapture -x -t jpg -R 100,240,900,640 "$OUT/1-by-default.jpg"; kill "$(cat "$DESK/plain.pid")"; defaults delete plain
cat > "$DESK/gpu.m" <<'S'
#import <WebKit/WebKit.h>
#import <objc/runtime.h>
#import <objc/message.h>
static IMP was;
static id mine(id self, SEL cmd, CGRect f, WKWebViewConfiguration *c) {
  for (id x in ((id (*)(id, SEL))objc_msgSend)((id)WKPreferences.class, sel_registerName("_features")))
    if ([[x valueForKey:@"key"] isEqual:@"UseGPUProcessForDOMRenderingEnabled"]) ((void (*)(id, SEL, BOOL, id))objc_msgSend)(c.preferences, sel_registerName("_setEnabled:forFeature:"), YES, x);
  return ((id (*)(id, SEL, CGRect, id))was)(self, cmd, f, c);
}
__attribute__((constructor)) static void go(void) { was = method_setImplementation(class_getInstanceMethod(WKWebView.class, @selector(initWithFrame:configuration:)), (IMP)mine); }
S
clang -dynamiclib -fobjc-arc -framework WebKit -framework Foundation -o "$DESK/gpu.dylib" "$DESK/gpu.m" 2>&1 | grep -E "error"
for n in 41 40; do A="$DESK/app-$n/Khizana.app"; mkdir -p "$A/Contents/Frameworks"; cp "$DESK/gpu.dylib" "$A/Contents/Frameworks/gpu.dylib"; codesign --force --sign - "$A/Contents/Frameworks/gpu.dylib"
  plutil -remove LSEnvironment "$A/Contents/Info.plist" 2>/dev/null; plutil -insert LSEnvironment -json "{\"DYLD_INSERT_LIBRARIES\": \"$A/Contents/Frameworks/gpu.dylib\"}" "$A/Contents/Info.plist"
  codesign --force --sign - --entitlements "$KZ/app/macos/Khizana.entitlements" "$A"; codesign --verify --verbose=1 "$A" 2>&1 | tail -1; /System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$A"; done
ear
for n in 40 41; do APP="$DESK/app-$n/Khizana.app"; up; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 3; shot 2-app$n; vmmap "$(pgrep -x Khizana | head -1)" 2>/dev/null | grep -c gpu.dylib; down; sleep 1; done
date -u +%T
