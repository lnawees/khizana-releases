# a program in the store's sandbox that closes and opens again: what lets it (its helper waits until it is gone, then asks the system for it)
pkill -f bin/a-002; pkill -x Khizana; mkdir -p /tmp/ag && cd /tmp/ag; date
cat > main.swift <<'S'
import AppKit
let f = NSHomeDirectory() + "/runs.txt", old = (try? String(contentsOfFile: f, encoding: .utf8)) ?? "", n = old.split(separator: "\n").count
try? (old + "\(n + 1): pid \(getpid()) parent \(getppid()) at \(Date().timeIntervalSince1970)\n").write(toFile: f, atomically: true, encoding: .utf8)
let app = NSApplication.shared; app.setActivationPolicy(.regular)
let hold = Pipe()
if n < 4 { DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
  let p = Process(); p.executableURL = URL(fileURLWithPath: "/bin/sh"); p.arguments = ["-c", "cat > /dev/null; sleep 0.4; exec /usr/bin/open \"$1\"", "sh", Bundle.main.bundlePath]; p.standardInput = hold
  do { try p.run() } catch { try? "\(error)".write(toFile: NSHomeDirectory() + "/err.txt", atomically: true, encoding: .utf8) }
  exit(0)
} }
app.run()
S
swiftc -O -o again main.swift 2>&1 | grep error; A="/tmp/ag/تجربة العودة.app"; rm -rf "$A"; mkdir -p "$A/Contents/MacOS"; cp again "$A/Contents/MacOS/again"
cat > "$A/Contents/Info.plist" <<'P'
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>CFBundleExecutable</key><string>again</string><key>CFBundleIdentifier</key><string>org.lab.again</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleShortVersionString</key><string>1.0</string><key>CFBundleVersion</key><string>1</string></dict></plist>
P
echo '<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>com.apple.security.app-sandbox</key><true/></dict></plist>' > e.plist
codesign -f -s - -o runtime --entitlements e.plist "$A" 2>&1 | tail -1; open "$A"; sleep 16; C=~/Library/Containers/org.lab.again/Data; cat $C/runs.txt $C/err.txt 2>/dev/null; pgrep -lf "again"; pkill -x again
log show --last 40s --predicate 'eventMessage CONTAINS "deny" AND (eventMessage CONTAINS "again" OR eventMessage CONTAINS "open(" OR eventMessage CONTAINS "sh(")' --style compact 2>/dev/null | cut -c1-200 | tail
