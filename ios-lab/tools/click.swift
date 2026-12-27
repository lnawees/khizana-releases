// A person's own quick taps: the Mac's mouse pressed on the Simulator's window (WebDriverAgent plays a second tap 2 to 5 ms after the first, whatever
// pause it is asked for).   click X Y HOLD [PAUSE …]   the times in ms; one press more for every pause
import CoreGraphics
import Foundation
let a = CommandLine.arguments.dropFirst().compactMap { Double($0) }
let at = CGPoint(x: a[0], y: a[1]), hold = a[2], pauses = a.dropFirst(3)
func post(_ t: CGEventType) { CGEvent(mouseEventSource: nil, mouseType: t, mouseCursorPosition: at, mouseButton: .left)?.post(tap: .cghidEventTap) }
func wait(_ ms: Double) { usleep(UInt32(ms * 1000)) }
post(.mouseMoved); wait(120)
post(.leftMouseDown); wait(hold); post(.leftMouseUp)
for p in pauses { wait(p); post(.leftMouseDown); wait(hold); post(.leftMouseUp) }
wait(60)
