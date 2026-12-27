#!/bin/bash
# The widgets alone in a small app that only hands over a made-up state (widget-lab/mac), built in a minute where all of Khizana takes half an hour:
# for what the widgets are on the home screen, light and dark, and the memory they take. Not for their presses.   [SRC=<khizana's folder>] shell.sh
. "$TOOLS/xcodegen.sh"
set -e
SRC=${SRC:-$KZ}; S=/tmp/shell; rm -rf $S; mkdir -p $S/app $S/given; L=/tmp/lab/rel/widget-lab/mac
cp -r "$SRC/app/ios/widgets" $S/widgets; mkdir -p $S/widgets/files; cp "$SRC"/app/widgets/fonts/*.ttf "$SRC"/app/ui/img/adiya/{wall,foot,strip}.webp $S/widgets/files/
cp $L/state.json $L/covers/*.jpg $S/given/
cat > $S/app/App.swift <<'X'
import SwiftUI
import WidgetKit
@main struct Shell: App {
  init() {
    let fm = FileManager.default, to = fm.containerURL(forSecurityApplicationGroupIdentifier: "group.org.khizanalibrary.app")!.appendingPathComponent("widgets")
    try? fm.createDirectory(at: to, withIntermediateDirectories: true)
    for f in try! fm.contentsOfDirectory(at: Bundle.main.url(forResource: "given", withExtension: nil)!, includingPropertiesForKeys: nil) { try? fm.removeItem(at: to.appendingPathComponent(f.lastPathComponent)); try! fm.copyItem(at: f, to: to.appendingPathComponent(f.lastPathComponent)) }
    WidgetCenter.shared.reloadAllTimelines()
  }
  var body: some Scene { WindowGroup { Text("handed over") } }
}
X
cat > $S/project.yml <<'X'
name: shell
targets:
  Shell:
    type: application
    platform: iOS
    sources: [app, {path: given, type: folder}]
    dependencies: [{target: khizana_widgets}]
    info: {path: app/Info.plist, properties: {UILaunchScreen: {}, UISupportedInterfaceOrientations: [UIInterfaceOrientationPortrait]}}
    entitlements: {path: app/app.entitlements, properties: {com.apple.security.application-groups: [group.org.khizanalibrary.app]}}
    settings: {base: {PRODUCT_BUNDLE_IDENTIFIER: org.khizanalibrary.app, IPHONEOS_DEPLOYMENT_TARGET: "16.4", TARGETED_DEVICE_FAMILY: "1,2", SWIFT_VERSION: "5.0"}}
  khizana_widgets:
    type: app-extension
    platform: iOS
    sources: [{path: widgets, excludes: ["Info.plist", "*.entitlements"]}]
    info: {path: widgets/Info.plist, properties: {CFBundleDisplayName: مكتبة خزانة, NSExtension: {NSExtensionPointIdentifier: com.apple.widgetkit-extension}}}
    entitlements: {path: widgets/widgets.entitlements, properties: {com.apple.security.application-groups: [group.org.khizanalibrary.app]}}
    settings: {base: {PRODUCT_NAME: KhizanaWidgets, PRODUCT_BUNDLE_IDENTIFIER: org.khizanalibrary.app.widgets, IPHONEOS_DEPLOYMENT_TARGET: "16.4", TARGETED_DEVICE_FAMILY: "1,2", SWIFT_VERSION: "5.0", SKIP_INSTALL: true}}
X
cd $S; xcodegen generate --spec project.yml
xcodebuild -project shell.xcodeproj -scheme Shell -configuration Release -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=YES CODE_SIGN_IDENTITY=- CODE_SIGN_STYLE=Manual SYMROOT=$S/out build > $S/log.txt 2>&1 || { grep -E "error:|BUILD" $S/log.txt | cut -c1-250 | head -20; exit 1; }
ls -d $S/out/Release-iphonesimulator/Shell.app
