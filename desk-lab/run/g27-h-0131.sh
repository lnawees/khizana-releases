. "$TOOLS/mac/mac.sh"
# macOS 27: after the whole screen Khizana's three buttons stand 4 dots higher and 3 nearer the side than before it (h-012, the pictures). A window made as Khizana's is, tried in
# four ways: what the system has of its toolbar and where the buttons are, before, in and after the whole screen
down
cat > "$DESK/bar.swift" <<'S'
import Cocoa
let way = CommandLine.arguments.dropFirst().first ?? "A"
class D: NSObject, NSApplicationDelegate {
  var w: NSWindow!, saved: NSWindow.StyleMask = []
  func tall(_ on: Bool) {
    if !on { w.toolbar = nil; return }
    let b = NSToolbar(identifier: "khizana"); b.allowsUserCustomization = false
    w.toolbar = b; w.toolbarStyle = .unifiedCompact; w.titlebarSeparatorStyle = .none
  }
  func say(_ s: String) {
    guard let c = w.standardWindowButton(.closeButton) else { return print(s, "no button") }
    let r = c.convert(c.bounds, to: nil)
    print("\(way) \(s): toolbar \(w.toolbar != nil) seen \(w.toolbar?.isVisible ?? false) | title bar \(w.frame.height - w.contentLayoutRect.height) | close at \(r.midX), \(w.frame.height - r.midY) | mask \(w.styleMask.rawValue)"); fflush(stdout)
  }
  func after(_ s: Double, _ f: @escaping () -> Void) { DispatchQueue.main.asyncAfter(deadline: .now() + s, execute: f) }
  func applicationDidFinishLaunching(_ n: Notification) {
    w = NSWindow(contentRect: NSRect(x: 0, y: 200, width: 1000, height: 600), styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView], backing: .buffered, defer: false)
    w.titlebarAppearsTransparent = true; w.titleVisibility = .hidden; w.collectionBehavior = [.fullScreenPrimary]; w.backgroundColor = .init(red: 0.86, green: 0.89, blue: 0.92, alpha: 1)
    saved = w.styleMask; tall(true); w.makeKeyAndOrderFront(nil); NSApp.activate(ignoringOtherApps: true)
    let c = NotificationCenter.default
    c.addObserver(forName: NSWindow.willEnterFullScreenNotification, object: w, queue: nil) { _ in if way != "D" { self.tall(false) } }
    c.addObserver(forName: NSWindow.didEnterFullScreenNotification, object: w, queue: nil) { _ in self.say("in the whole screen"); self.after(1.5) { self.w.toggleFullScreen(nil) } }
    c.addObserver(forName: NSWindow.willExitFullScreenNotification, object: w, queue: nil) { _ in if way != "D" && way != "E" { self.tall(true) } }
    c.addObserver(forName: NSWindow.didExitFullScreenNotification, object: w, queue: nil) { _ in
      self.say("left it")
      if way != "B" { DispatchQueue.main.async { self.w.styleMask = self.saved; self.say("the mask set again") } }   // (as tao does)
      if way == "C" || way == "E" { self.after(0.05) { self.tall(true); self.say("the toolbar set again") } }
      self.after(1.5) { self.say("a while after"); let p = Process(); p.executableURL = URL(fileURLWithPath: "/usr/sbin/screencapture"); let o = ProcessInfo.processInfo.environment["OUT"]!; p.arguments = ["-x", "-t", "jpg", "-R", "0,200,300,120", "\(o)/way-\(way).jpg"]; try? p.run(); p.waitUntilExit(); NSApp.terminate(nil) }
    }
    after(1) { self.say("at first"); self.w.toggleFullScreen(nil) }
  }
}
let a = NSApplication.shared; a.setActivationPolicy(.regular); let d = D(); a.delegate = d; a.run()
S
swiftc -O -o "$DESK/bar" "$DESK/bar.swift" 2>&1 | grep error
for x in A B C D E; do "$DESK/bar" $x & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 0.5; done; kill -9 $p 2>/dev/null; sleep 0.5; done
date -u +%T
