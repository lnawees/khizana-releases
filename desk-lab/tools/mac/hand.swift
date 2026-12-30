// A person's hand on this Mac: the mouse, the trackpad and the keyboard, as events of the system's own.
//   hand move X Y | click X Y [times] | right X Y | drag X1 Y1 X2 Y2 [ms] | ctrlclick X Y | cmdclick X Y
//   hand swipe X Y DX DY [steps] [glide] [FX FY]     two fingers on the trackpad: phases, and a glide after («glide» 1)
//   hand notch X Y LINES [n]                 a mouse's wheel, n notches of LINES lines
//   hand pinch X Y SCALE [steps]             two fingers that spread (1.5) or close (0.7)
//   hand key cmd+shift+t | text «…»
import AppKit
import CoreGraphics

let a = Array(CommandLine.arguments.dropFirst())
let n = a.dropFirst().map { Double($0) ?? 0 }
let src = CGEventSource(stateID: .hidSystemState)

func ms(_ v: Double) { usleep(UInt32(max(0, v) * 1000)) }

func mouse(_ t: CGEventType, _ p: CGPoint, _ b: CGMouseButton = .left, clicks: Int64 = 1, flags: CGEventFlags = []) {
  guard let e = CGEvent(mouseEventSource: src, mouseType: t, mouseCursorPosition: p, mouseButton: b) else { return }
  e.setIntegerValueField(.mouseEventClickState, value: clicks)
  e.flags = flags
  e.post(tap: .cghidEventTap)
}

func at(_ i: Int) -> CGPoint { CGPoint(x: n[i], y: n[i + 1]) }
func go(_ p: CGPoint) { mouse(.mouseMoved, p); ms(80) }

func scroll(_ dx: Double, _ dy: Double, phase: Int64, glide: Int64, at p: CGPoint) {
  guard let e = CGEvent(scrollWheelEvent2Source: src, units: .pixel, wheelCount: 2, wheel1: Int32(dy.rounded()), wheel2: Int32(dx.rounded()), wheel3: 0) else { return }
  e.setIntegerValueField(.scrollWheelEventIsContinuous, value: 1)
  e.setIntegerValueField(.scrollWheelEventScrollPhase, value: phase)
  e.setIntegerValueField(.scrollWheelEventMomentumPhase, value: glide)
  e.location = p
  e.post(tap: .cghidEventTap)
}

let KEYS: [String: CGKeyCode] = [
  "a": 0, "s": 1, "d": 2, "f": 3, "h": 4, "g": 5, "z": 6, "x": 7, "c": 8, "v": 9, "b": 11, "q": 12, "w": 13, "e": 14, "r": 15, "y": 16, "t": 17,
  "1": 18, "2": 19, "3": 20, "4": 21, "=": 24, "9": 25, "-": 27, "8": 28, "0": 29, "]": 30, "o": 31, "u": 32, "[": 33, "i": 34, "p": 35,
  "return": 36, "l": 37, "j": 38, "k": 40, ",": 43, "/": 44, "n": 45, "m": 46, ".": 47, "tab": 48, "space": 49, "delete": 51, "esc": 53,
  "left": 123, "right": 124, "down": 125, "up": 126, "f3": 99, "f11": 103, "pagedown": 121, "pageup": 116, "home": 115, "end": 119,
]

switch a.first ?? "" {
case "move":
  go(at(0))
case "click":
  let p = at(0), times = n.count > 2 ? Int(n[2]) : 1
  go(p)
  for i in 1...times {
    mouse(.leftMouseDown, p, clicks: Int64(i))
    ms(50)
    mouse(.leftMouseUp, p, clicks: Int64(i))
    ms(70)
  }
case "ctrlclick", "cmdclick":
  let p = at(0), f: CGEventFlags = a[0] == "ctrlclick" ? .maskControl : .maskCommand
  go(p)
  mouse(.leftMouseDown, p, flags: f)
  ms(60)
  mouse(.leftMouseUp, p, flags: f)
case "right":
  let p = at(0)
  go(p)
  mouse(.rightMouseDown, p, .right)
  ms(60)
  mouse(.rightMouseUp, p, .right)
case "drag":
  let p = at(0), q = at(2), t = n.count > 4 ? n[4] : 500
  go(p)
  mouse(.leftMouseDown, p)
  ms(n.count > 5 ? n[5] : 120)
  var was = p
  for i in 1...20 {
    let k = Double(i) / 20, to = CGPoint(x: (p.x + (q.x - p.x) * k).rounded(), y: (p.y + (q.y - p.y) * k).rounded())
    if let e = CGEvent(mouseEventSource: src, mouseType: .leftMouseDragged, mouseCursorPosition: to, mouseButton: .left) {
      e.setIntegerValueField(.mouseEventClickState, value: 1)
      e.setIntegerValueField(.mouseEventDeltaX, value: Int64(to.x - was.x))
      e.setIntegerValueField(.mouseEventDeltaY, value: Int64(to.y - was.y))
      e.flags = []
      e.post(tap: .cghidEventTap)
    }
    was = to
    ms(t / 20)
  }
  ms(80)
  mouse(.leftMouseUp, q)
case "swipe":
  let p = at(0), dx = n[2], dy = n[3], steps = n.count > 4 && n[4] > 0 ? Int(n[4]) : 12, glide = n.count > 5 && n[5] > 0
  go(p)
  // (a trackpad says first that fingers rest on it, then begins with a first small step)
  scroll(0, 0, phase: 128, glide: 0, at: p)
  ms(30)
  // (FX FY: that first step's own way, as a real hand's is seldom straight)
  if n.count > 7 { scroll(n[6], n[7], phase: 1, glide: 0, at: p) } else {
  scroll(dx == 0 ? 0 : (dx > 0 ? 2 : -2), dy == 0 ? 0 : (dy > 0 ? 2 : -2), phase: 1, glide: 0, at: p) }
  ms(8)
  for _ in 0..<steps {
    scroll(dx / Double(steps), dy / Double(steps), phase: 2, glide: 0, at: p)
    ms(8.3)
  }
  scroll(0, 0, phase: 4, glide: 0, at: p)
  ms(8)
  if glide {
    let across = abs(dx) >= abs(dy), sign = across ? (dx > 0 ? 1.0 : -1.0) : (dy > 0 ? 1.0 : -1.0)
    var v = max(abs(dx), abs(dy)) / Double(steps), first = true
    while v > 0.7 {
      scroll(across ? sign * v : 0, across ? 0 : sign * v, phase: 0, glide: first ? 1 : 2, at: p)
      first = false
      v *= 0.94
      ms(8.3)
    }
    scroll(0, 0, phase: 0, glide: 3, at: p)
  }
case "notch":
  let p = at(0), lines = Int32(n[2]), times = n.count > 3 ? Int(n[3]) : 1
  go(p)
  for _ in 0..<times {
    CGEvent(scrollWheelEvent2Source: src, units: .line, wheelCount: 1, wheel1: lines, wheel2: 0, wheel3: 0)?.post(tap: .cghidEventTap)
    ms(60)
  }
case "pinch":
  let p = at(0), scale = n[2], steps = n.count > 3 ? Int(n[3]) : 14
  go(p)
  func zoom(_ v: Double, _ phase: Int64) {
    guard let e = CGEvent(source: nil) else { return }
    e.setIntegerValueField(CGEventField(rawValue: 55)!, value: 29)
    e.setIntegerValueField(CGEventField(rawValue: 110)!, value: 8)
    e.setIntegerValueField(CGEventField(rawValue: 132)!, value: phase)
    e.setDoubleValueField(CGEventField(rawValue: 113)!, value: v)
    e.location = p
    e.post(tap: .cghidEventTap)
  }
  zoom(0, 1)
  ms(10)
  for _ in 0..<steps {
    zoom((scale - 1) / Double(steps), 2)
    ms(10)
  }
  zoom(0, 4)
case "key":
  var parts = a[1].split(separator: "+").map(String.init), f: CGEventFlags = []
  let last = parts.removeLast()
  for m in parts {
    switch m {
    case "cmd": f.insert(.maskCommand)
    case "shift": f.insert(.maskShift)
    case "ctrl": f.insert(.maskControl)
    case "opt": f.insert(.maskAlternate)
    default: break
    }
  }
  guard let k = KEYS[last] else {
    print("no such key: \(last)")
    exit(2)
  }
  for down in [true, false] {
    let e = CGEvent(keyboardEventSource: src, virtualKey: k, keyDown: down)
    e?.flags = f
    e?.post(tap: .cghidEventTap)
    ms(50)
  }
case "text":
  for ch in a[1] {
    let u = Array(String(ch).utf16)
    for down in [true, false] {
      let e = CGEvent(keyboardEventSource: src, virtualKey: 0, keyDown: down)
      e?.keyboardSetUnicodeString(stringLength: u.count, unicodeString: u)
      e?.flags = []
      e?.post(tap: .cghidEventTap)
      ms(12)
    }
  }
default:
  print("what?")
  exit(2)
}
ms(120)
