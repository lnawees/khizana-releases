// dragger FILE X Y: a small window at X, Y (from the top) whose press begins to drag FILE, as the Finder does
import AppKit
final class Pull: NSView, NSDraggingSource {
  let file: URL
  init(_ f: URL) { file = f; super.init(frame: NSRect(x: 0, y: 0, width: 160, height: 90)) }
  required init?(coder: NSCoder) { fatalError() }
  override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
  override func draw(_ r: NSRect) { NSColor.systemTeal.setFill(); bounds.fill() }
  func draggingSession(_ s: NSDraggingSession, sourceOperationMaskFor c: NSDraggingContext) -> NSDragOperation { [.copy, .generic, .link] }
  func draggingSession(_ s: NSDraggingSession, endedAt p: NSPoint, operation o: NSDragOperation) { print("ended, operation \(o.rawValue)"); fflush(stdout) }
  override func mouseDown(with e: NSEvent) { print("pressed"); fflush(stdout) }
  var gone = false
  override func mouseUp(with e: NSEvent) { gone = false }
  override func mouseDragged(with e: NSEvent) {
    if gone { return }
    gone = true
    let i = NSDraggingItem(pasteboardWriter: file as NSURL)
    i.setDraggingFrame(NSRect(x: 60, y: 25, width: 40, height: 40), contents: NSWorkspace.shared.icon(forFile: file.path))
    beginDraggingSession(with: [i], event: e, source: self)
    print("begun"); fflush(stdout)
  }
}
let a = CommandLine.arguments, app = NSApplication.shared
app.setActivationPolicy(.accessory)
let h = NSScreen.main!.frame.height
let w = NSWindow(contentRect: NSRect(x: Double(a[2])!, y: h - Double(a[3])! - 90, width: 160, height: 90), styleMask: [.borderless], backing: .buffered, defer: false)
w.level = .floating
w.contentView = Pull(URL(fileURLWithPath: a[1]))
w.orderFrontRegardless()
app.run()
