// Every window on the screen, whoever's it is: owner, name, layer, place.
import CoreGraphics
let all = (CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as? [[String: Any]]) ?? []
for w in all { let b = CGRect(dictionaryRepresentation: w["kCGWindowBounds"] as! CFDictionary) ?? .zero; print(w["kCGWindowOwnerName"] ?? "?", w["kCGWindowOwnerPID"] ?? 0, "layer", w["kCGWindowLayer"] ?? 0, Int(b.minX), Int(b.minY), Int(b.width), Int(b.height), w["kCGWindowName"] ?? "") }
