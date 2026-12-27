// The number the system gives Khizana's window, for a picture of it alone.
import CoreGraphics
let all = (CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]]) ?? []
let mine = all.filter { ($0["kCGWindowOwnerPID"] as? Int) == Int(CommandLine.arguments[1]) && ($0["kCGWindowLayer"] as? Int) == 0 }
let sizes = mine.map { w -> (Int, CGRect) in (w["kCGWindowNumber"] as? Int ?? 0, CGRect(dictionaryRepresentation: w["kCGWindowBounds"] as! CFDictionary) ?? .zero) }
if let big = sizes.max(by: { $0.1.width * $0.1.height < $1.1.width * $1.1.height }) { print(big.0, Int(big.1.minX), Int(big.1.minY), Int(big.1.width), Int(big.1.height)) }
