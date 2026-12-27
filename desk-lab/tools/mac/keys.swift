// The Mac's keyboard layouts: keys list | table <id> | on <id> (switched on and chosen) | now
import Carbon
import Foundation

func text(_ s: TISInputSource, _ k: CFString) -> String {
  guard let p = TISGetInputSourceProperty(s, k) else { return "" }
  return Unmanaged<CFString>.fromOpaque(p).takeUnretainedValue() as String
}
let all = (TISCreateInputSourceList(nil, true)?.takeRetainedValue() as? [TISInputSource]) ?? []
func source(_ id: String) -> TISInputSource? { all.first { text($0, kTISPropertyInputSourceID) == id } }
func char(_ s: TISInputSource, _ code: UInt16, _ mods: UInt32) -> String {
  guard let p = TISGetInputSourceProperty(s, kTISPropertyUnicodeKeyLayoutData) else { return "" }
  let d = Unmanaged<CFData>.fromOpaque(p).takeUnretainedValue() as Data
  var dead: UInt32 = 0, n = 0, buf = [UniChar](repeating: 0, count: 8)
  _ = d.withUnsafeBytes { UCKeyTranslate($0.bindMemory(to: UCKeyboardLayout.self).baseAddress!, code, UInt16(kUCKeyActionDown), (mods >> 8) & 0xff, UInt32(LMGetKbdType()), OptionBits(kUCKeyTranslateNoDeadKeysMask), &dead, buf.count, &n, &buf) }
  return String(utf16CodeUnits: buf, count: n)
}
let a = CommandLine.arguments.dropFirst().map { $0 }
switch a.first ?? "" {
case "list":
  for s in all where text(s, kTISPropertyInputSourceID).contains("keylayout") { let id = text(s, kTISPropertyInputSourceID); if id.contains("rabic") || id.contains("Persian") || id.contains("Urdu") || id.hasSuffix(".US") || id.hasSuffix(".ABC") { print(id, "|", text(s, kTISPropertyLocalizedName)) } }
case "table":
  guard let us = source("com.apple.keylayout.US"), let s = source(a[1]) else { print("no \(a[1])"); exit(1) }
  var t: [[String]] = []
  for c in UInt16(0)...UInt16(50) where c != 36 && c != 48 && c != 49 {
    let u = char(us, c, 0), U = char(us, c, UInt32(shiftKey))
    if u.isEmpty || u.unicodeScalars.first!.value < 33 { continue }
    t.append([u, char(s, c, 0), U, char(s, c, UInt32(shiftKey)), char(s, c, UInt32(cmdKey))])
  }
  print(a[1], String(data: try! JSONSerialization.data(withJSONObject: t, options: [.withoutEscapingSlashes]), encoding: .utf8)!)
case "on":
  guard let s = source(a[1]) else { print("no \(a[1])"); exit(1) }
  print("enabled", TISEnableInputSource(s), "chosen", TISSelectInputSource(s))
case "now":
  print(text(TISCopyCurrentKeyboardInputSource().takeRetainedValue(), kTISPropertyInputSourceID))
default: print("?")
}
