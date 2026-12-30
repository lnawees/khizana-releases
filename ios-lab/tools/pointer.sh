#!/bin/bash
# WebDriverAgent once more, with a mouse and a trackpad in its hand (an iPad with a keyboard's trackpad):
#   POST /session/…/wda/kzpointer {how: click|rightClick|doubleClick|hover|scroll|drag, x, y, dx, dy, ms}       pointer.sh build | pointer.sh put
if [ "$1" = put ]; then
  id=$(cat /tmp/pad.udid); R=$(ls -d /tmp/wda2/Build/Products/*simulator/WebDriverAgentRunner-Runner.app)
  xcrun simctl terminate "$id" com.facebook.WebDriverAgentRunner.xctrunner; xcrun simctl install "$id" "$R"
  SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
  for i in $(seq 40); do curl -s -m 3 -o /dev/null http://127.0.0.1:8101/status && break; sleep 1.5; done; exit 0
fi
rm -rf /tmp/wda-ptr /tmp/wda2; cp -r /tmp/wda-src/package /tmp/wda-ptr; cd /tmp/wda-ptr
python3 - <<'P'
p='WebDriverAgentLib/Commands/FBCustomCommands.m'; s=open(p).read()
s=s.replace('#import "FBCustomCommands.h"\n','#import "FBCustomCommands.h"\n#import <objc/message.h>\n#import "XCUICoordinate.h"\n',1)
s=s.replace('    [[FBRoute OPTIONS:@"/*"].withoutSession','    [[FBRoute POST:@"/wda/kzpointer"] respondWithTarget:self action:@selector(handleKZPointer:)],\n    [[FBRoute OPTIONS:@"/*"].withoutSession',1)
s=s.replace('#pragma mark - Commands\n','''#pragma mark - Commands

+ (id<FBResponsePayload>)handleKZPointer:(FBRouteRequest *)request
{
  NSDictionary *a = request.arguments;
  XCUIApplication *app = request.session.activeApplication;
  XCUICoordinate *o = [app coordinateWithNormalizedOffset:CGVectorMake(0, 0)];
  XCUICoordinate *c = [o coordinateWithOffset:CGVectorMake([a[@"x"] doubleValue], [a[@"y"] doubleValue])];
  CGFloat dx = [a[@"dx"] doubleValue], dy = [a[@"dy"] doubleValue];
  NSString *how = a[@"how"];
  @try {
    if ([how isEqualToString:@"scroll"]) ((void (*)(id, SEL, CGFloat, CGFloat))objc_msgSend)(c, NSSelectorFromString(@"scrollByDeltaX:deltaY:"), dx, dy);
    else if ([how isEqualToString:@"drag"]) ((void (*)(id, SEL, NSTimeInterval, id))objc_msgSend)(c, NSSelectorFromString(@"clickForDuration:thenDragToCoordinate:"), [a[@"ms"] doubleValue] / 1000, [c coordinateWithOffset:CGVectorMake(dx, dy)]);
    else ((void (*)(id, SEL))objc_msgSend)(c, NSSelectorFromString(how));
  } @catch (NSException *e) {
    return FBResponseWithStatus([FBCommandStatus unknownErrorWithMessage:e.reason traceback:nil]);
  }
  return FBResponseWithOK();
}
''',1)
open(p,'w').write(s)
P
time xcodebuild build-for-testing -project WebDriverAgent.xcodeproj -scheme WebDriverAgentRunner -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/wda2 ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO COMPILER_INDEX_STORE_ENABLE=NO GCC_TREAT_WARNINGS_AS_ERRORS=0 > /tmp/wda2-build.log 2>&1 || grep -E "error:|BUILD" /tmp/wda2-build.log | head -20
tail -3 /tmp/wda2-build.log; ls -d /tmp/wda2/Build/Products/*simulator/WebDriverAgentRunner-Runner.app
X=$(xcode-select -p)/Platforms/iPhoneSimulator.platform/Developer/Library/Frameworks/XCTest.framework/Headers; ls "$X" | tr '\n' ' '; F=$(xcode-select -p)/Platforms/iPhoneSimulator.platform/Developer/Library/Frameworks/XCUIAutomation.framework/Headers; grep -n "hover\|rightClick\|scrollByDelta\|thenDragToCoordinate\|TARGET_OS\|API_AVAIL" "$F/XCUICoordinate.h" "$X/XCUICoordinate.h" 2>/dev/null | cut -c1-220 | tail -30
