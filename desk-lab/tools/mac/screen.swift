// The Mac's screen in another size:  screen            what it can be
//                                    screen 1920 1080 [2]   that many points (2: twice the dots)
import AppKit
import CoreGraphics
let id = CGMainDisplayID()
let all = (CGDisplayCopyAllDisplayModes(id, [kCGDisplayShowDuplicateLowResolutionModes: kCFBooleanTrue] as CFDictionary) as? [CGDisplayMode]) ?? []
let a = CommandLine.arguments.dropFirst().compactMap { Int($0) }
func say(_ m: CGDisplayMode) -> String { "\(m.width)x\(m.height) of \(m.pixelWidth)x\(m.pixelHeight)" }
if a.count < 2 {
  if let m = CGDisplayCopyDisplayMode(id) { print("now", say(m)) }
  for s in Set(all.map(say)).sorted() { print(s) }
  exit(0)
}
let k = a.count > 2 ? a[2] : 1
guard let m = all.first(where: { $0.width == a[0] && $0.height == a[1] && $0.pixelWidth == a[0] * k }) ?? all.first(where: { $0.width == a[0] && $0.height == a[1] }) else { print("no such size"); exit(1) }
var c: CGDisplayConfigRef?
CGBeginDisplayConfiguration(&c)
CGConfigureDisplayWithDisplayMode(c, id, m, nil)
print(CGCompleteDisplayConfiguration(c, .forSession) == .success ? "now \(say(m))" : "refused")
