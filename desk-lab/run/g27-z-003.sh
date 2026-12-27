. "$TOOLS/mac/mac.sh"
# macOS 27 on this virtual machine: Safari itself and a program of ten lines show a page's ground only (the web content's process draws by itself there and its sandbox lets it have
# no surface). Can WebKit be made to draw in its GPU process here, so that Khizana can be looked at?
for i in $(seq 100); do [ -e "$DESK/out/h-002/exit.txt" ] && break; sleep 2; done; down
cat > "$DESK/plain2.swift" <<'S'
import Cocoa
import WebKit
typealias SetF = @convention(c) (AnyObject, Selector, Bool, AnyObject) -> Void
typealias IsF = @convention(c) (AnyObject, Selector, AnyObject) -> Bool
let on = Set(CommandLine.arguments.dropFirst().filter { !$0.hasPrefix("-") }), off = Set(CommandLine.arguments.dropFirst().filter { $0.hasPrefix("-") }.map { String($0.dropFirst()) })
class D: NSObject, NSApplicationDelegate {
  var w: NSWindow!
  func applicationDidFinishLaunching(_ n: Notification) {
    w = NSWindow(contentRect: NSRect(x: 100, y: 200, width: 900, height: 600), styleMask: [.titled, .closable, .resizable], backing: .buffered, defer: false)
    let c = WKWebViewConfiguration(), p = c.preferences
    let setS = NSSelectorFromString("_setEnabled:forFeature:"), isS = NSSelectorFromString("_isEnabledForFeature:")
    let setF = unsafeBitCast(p.method(for: setS), to: SetF.self), isF = unsafeBitCast(p.method(for: isS), to: IsF.self)
    let all = (WKPreferences.self as AnyObject).perform(NSSelectorFromString("_features"))?.takeUnretainedValue() as? [NSObject] ?? []
    for f in all {
      let k = f.value(forKey: "key") as? String ?? "?", l = k.lowercased()
      if on.contains(k) { setF(p, setS, true, f) }
      if off.contains(k) { setF(p, setS, false, f) }
      if l.contains("gpu") || l.contains("surface") || l.contains("remote") || l.contains("drawing") || l.contains("acceler") || on.contains(k) || off.contains(k) { print(k, isF(p, isS, f), f.value(forKey: "defaultValue") ?? "") }
    }
    fflush(stdout)
    let v = WKWebView(frame: w.contentView!.bounds, configuration: c)
    v.autoresizingMask = [.width, .height]
    w.contentView!.addSubview(v)
    v.loadHTMLString("<body style='background:#fee'><h1 style='color:#c00'>Hello مكتبة خزانة</h1><div style='width:200px;height:100px;background:linear-gradient(red,blue);border-radius:20px'></div><canvas id=c width=200 height=100></canvas><script>const x=c.getContext('2d');x.fillStyle='green';x.fillRect(0,0,200,100)</script></body>", baseURL: nil)
    w.makeKeyAndOrderFront(nil); NSApp.activate(ignoringOtherApps: true)
  }
}
let a = NSApplication.shared; a.setActivationPolicy(.regular); let d = D(); a.delegate = d; a.run()
S
swiftc -O -o "$DESK/plain2" "$DESK/plain2.swift" 2>&1 | grep error
try() { local n="$1"; shift; ("$DESK/plain2" "$@" > "$OUT/$n.txt" 2>&1 & echo $! > "$DESK/plain.pid"); sleep 5; screencapture -x -t jpg -R 100,240,900,640 "$OUT/$n.jpg"; ps ax -o command | grep "com.apple.WebKit.GPU$" | grep -v grep | wc -l; kill "$(cat "$DESK/plain.pid")"; sleep 1; }
try 1-as-it-is; cat "$OUT/1-as-it-is.txt"
try 2-dom-in-gpu UseGPUProcessForDOMRenderingEnabled
try 3-dom-in-gpu-canvas UseGPUProcessForDOMRenderingEnabled UseGPUProcessForCanvasRenderingEnabled UseGPUProcessForMediaEnabled
try 4-no-surfaces -AcceleratedDrawingEnabled -CanvasUsesAcceleratedDrawing
date -u +%T
