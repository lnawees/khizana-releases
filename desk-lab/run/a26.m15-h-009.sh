. "$TOOLS/mac/mac.sh"
# what makes a Mac's program written from the right: TextEdit, a small program of ours and Khizana, each way
lights() { osascript -e "tell application \"System Events\" to tell process \"$1\" to get {position, size} of window 1" -e "tell application \"System Events\" to tell process \"$1\" to get position of (first button of window 1 whose subrole is \"AXCloseButton\")" 2>&1 | tr '\n' ' '; echo; }
T="$DESK/rtl"; mkdir -p "$T/Rtl.app/Contents/MacOS" "$T/Rtl.app/Contents/Resources/ar.lproj"
cat > "$T/m.swift" <<'S'
import AppKit
let a = NSApplication.shared
a.setActivationPolicy(.regular)
print("direction", a.userInterfaceLayoutDirection.rawValue, "localizations", Bundle.main.preferredLocalizations, "languages", Locale.preferredLanguages, "text", UserDefaults.standard.object(forKey: "AppleTextDirection") ?? "-", UserDefaults.standard.object(forKey: "NSForceRightToLeftWritingDirection") ?? "-")
let w = NSWindow(contentRect: NSRect(x: 100, y: 100, width: 400, height: 300), styleMask: [.titled, .closable, .resizable, .miniaturizable], backing: .buffered, defer: false)
let b = w.standardWindowButton(.closeButton)!
print("close at", b.superview!.convert(b.frame, to: nil).minX, "of", w.frame.width, "window direction", w.windowTitlebarLayoutDirection.rawValue)
S
swiftc -O -o "$T/Rtl.app/Contents/MacOS/Rtl" "$T/m.swift" 2>&1 | grep error
plist() { cat > "$T/Rtl.app/Contents/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>CFBundleIdentifier</key><string>lab.rtl</string><key>CFBundleExecutable</key><string>Rtl</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleName</key><string>Rtl</string>$1</dict></plist>
P
}
echo 'CFBundleName = "ت";' > "$T/Rtl.app/Contents/Resources/ar.lproj/InfoPlist.strings"
try() { echo "-- $1"; "$T/Rtl.app/Contents/MacOS/Rtl" $2; }
runs() {
  plist '<key>CFBundleDevelopmentRegion</key><string>ar</string><key>CFBundleLocalizations</key><array><string>ar</string></array>'; try "ar only"
  try "ar only, asked" "-AppleTextDirection YES -NSForceRightToLeftWritingDirection YES"; try "ar only, force alone" "-NSForceRightToLeftWritingDirection YES"; try "ar only, text alone" "-AppleTextDirection YES"
  plist '<key>CFBundleDevelopmentRegion</key><string>en</string><key>CFBundleLocalizations</key><array><string>en</string><string>ar</string></array>'; try "en and ar"
}
echo "=== an English Mac"; runs; defaults read -g | grep -i "direction\|lang\|locale"
echo "=== an Arabic Mac"; defaults write -g AppleLanguages '("ar-IQ","en")'; defaults write -g AppleLocale ar_IQ; sleep 1; runs
open -n -a TextEdit; sleep 3; hand key cmd+n; sleep 1.5; echo "TextEdit $(lights TextEdit)"; shot 1-textedit; osascript -e 'tell application "TextEdit" to quit'; sleep 1
down; up; echo "Khizana $(lights Khizana)"
down; up --args -AppleTextDirection YES -NSForceRightToLeftWritingDirection YES; echo "Khizana, asked $(lights Khizana)"; echo 'return [window.KHIZANA_MAC, document.body.className]' | page; shot 2-asked
down; defaults write -g AppleLanguages '("en-US")'; defaults write -g AppleLocale en_US; sleep 1; up; echo "Khizana, English $(lights Khizana)"
