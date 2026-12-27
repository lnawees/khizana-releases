// The widgets' drawing and their days (khizana app/ios/widgets) on a Mac by themselves: `draw <lab> <files> <out>`.
import CoreGraphics
import Foundation
import ImageIO

let lab = URL(fileURLWithPath: CommandLine.arguments[1]), files = URL(fileURLWithPath: CommandLine.arguments[2]), out = URL(fileURLWithPath: CommandLine.arguments[3])
func read(_ n: String) -> Json? { (try? Data(contentsOf: lab.appendingPathComponent(n))).flatMap { try? JSONSerialization.jsonObject(with: $0) as? Json } }

for f in ["a", "b"] {
  let j = read("days-\(f).json")!, t = j["turns"] as! [Int], w = WidgetDays(j)
  var all: [Json] = []
  for c in 0..<t.count - 1 {
    for (at, first) in [(Double(t[c]) * 60, true), (Double(t[c + 1]) * 60 - 0.001, false)] {
      let m = w.moment(Date(timeIntervalSince1970: at))!
      if Int(m.till.timeIntervalSince1970) != t[c + 1] * 60 { print("till", c, m.till, t[c + 1]) }
      if first { all.append(["day": m.day, "night": m.night, "title": w.title(m), "date": w.date(m), "great": w.great(m)?.name ?? "", "rows": w.next(m, 4).map { [$0.d, $0.name, $0.event, $0.go, $0.now, $0.civil] as [Any] }]) }
    }
  }
  try! JSONSerialization.data(withJSONObject: all).write(to: out.appendingPathComponent("sw-\(f).json"))
  let far = w.moment(Date(timeIntervalSince1970: Double(t.last! + 1440 * 30) * 60))!
  print("far", far.day, far.night)
}
let began = Date()
for line in try! String(contentsOf: lab.appendingPathComponent("jobs.txt"), encoding: .utf8).split(separator: "\n") {
  let p = line.split(separator: "|", omittingEmptySubsequences: false).map(String.init)
  let art = WidgetArt(p[1] == "-" ? nil : read(p[1]), at: Date(timeIntervalSince1970: Double(p[5])! * 60), night: p[1] == "state-night.json" || p[0].hasPrefix("dark"), asset: { files.appendingPathComponent($0) }, cover: { lab.appendingPathComponent("covers/\($0).jpg") })
  guard let pic = art.draw(p[2], CGFloat(Double(p[3])!), CGFloat(Double(p[4])!), scale: 2) else { print("nothing for", p[0]); continue }
  let d = CGImageDestinationCreateWithURL(out.appendingPathComponent(p[0] + ".jpg") as CFURL, "public.jpeg" as CFString, 1, nil)!
  CGImageDestinationAddImage(d, pic.map, [kCGImageDestinationLossyCompressionQuality: 0.88] as CFDictionary)
  CGImageDestinationFinalize(d)
  print(p[0], pic.presses.map { "\($0.go)@\(Int($0.at.minX)),\(Int($0.at.minY)),\(Int($0.at.width))x\(Int($0.at.height))" }.joined(separator: " "))
}
print("drawn in", Date().timeIntervalSince(began))
