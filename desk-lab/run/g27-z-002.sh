. "$TOOLS/mac/mac.sh"
# macOS 27: the window came up empty in h-001's pictures while its page was there and answered. Is it Khizana, its signature, this machine's painting, or the picture taking?
for i in $(seq 200); do [ -e "$DESK/out/h-001/exit.txt" ] && break; sleep 2; done; down; sleep 1
cat > "$DESK/plain.swift" <<'S'
import Cocoa
import WebKit
class D: NSObject, NSApplicationDelegate {
  var w: NSWindow!
  func applicationDidFinishLaunching(_ n: Notification) {
    w = NSWindow(contentRect: NSRect(x: 100, y: 200, width: 900, height: 600), styleMask: [.titled, .closable, .resizable], backing: .buffered, defer: false)
    let v = WKWebView(frame: w.contentView!.bounds, configuration: WKWebViewConfiguration())
    v.autoresizingMask = [.width, .height]
    w.contentView!.addSubview(v)
    v.loadHTMLString("<body style='background:#fee'><h1 style='color:#c00'>Hello مكتبة خزانة</h1><div style='width:200px;height:100px;background:linear-gradient(red,blue);border-radius:20px'></div><canvas id=c width=200 height=100></canvas><script>const x=c.getContext('2d');x.fillStyle='green';x.fillRect(0,0,200,100)</script></body>", baseURL: nil)
    w.makeKeyAndOrderFront(nil); NSApp.activate(ignoringOtherApps: true)
  }
}
let a = NSApplication.shared; a.setActivationPolicy(.regular); let d = D(); a.delegate = d; a.run()
S
swiftc -O -o "$DESK/plain" "$DESK/plain.swift" 2>&1 | grep error
("$DESK/plain" > "$OUT/plain.txt" 2>&1 & echo $! > "$DESK/plain.pid"); sleep 7; shot 1-plain; ps ax -o pid,etime,command | grep -i -E "webkit|plain" | grep -v grep | cut -c1-170; kill "$(cat "$DESK/plain.pid")"
open -a Safari "https://khizanalibrary.org"; sleep 14; shot 2-safari; osascript -e 'tell application "Safari" to quit' 2>&1; sleep 2; pkill -x Safari
ear
for n in 41 40; do APP="$DESK/app-$n/Khizana.app"; up; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 3; shot 3-app$n
  echo "app $n: $(echo 'let n = 0; const t = performance.now(); await new Promise((ok) => { const f = () => { n++; performance.now() - t < 1500 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); setTimeout(ok, 4000); }); const b = getComputedStyle(document.body); return [navigator.userAgent, "frames in 1.5 s " + n, document.visibilityState, "body " + b.backgroundColor + " " + b.opacity, "app " + getComputedStyle(document.getElementById("app")).opacity, devicePixelRatio].join(" | ")' | page)"
  echo 'const d = document.createElement("div"); d.id = "trial"; d.style.cssText = "position:fixed;inset:200px 200px auto auto;width:300px;height:160px;background:#c00;color:#fff;font-size:40px;z-index:99999"; d.textContent = "Hello"; document.body.append(d); document.body.style.background = "#0a0"; return 1' | page; sleep 1.5; shot 4-app$n-trial
  echo 'const d = document.getElementById("trial"); d.style.willChange = "transform"; d.textContent = ""; return 1' | page; sleep 1.5; shot 5-app$n-trial2
  ps ax -o pid,etime,command | grep -i -E "webkit|Khizana" | grep -v -E "grep|node" | cut -c1-170; down; sleep 1.5
done
log show --last 5m --predicate '(process CONTAINS "WebKit" OR process == "Khizana" OR process == "WindowServer") AND (messageType == error OR messageType == fault)' --style compact 2>/dev/null | cut -c1-260 | awk '{ $1=""; $2=""; print }' | sed -E 's/\[[0-9]+:[0-9a-f]+\]//' | sort | uniq -c | sort -rn | head -60
ls -t ~/Library/Logs/DiagnosticReports /Library/Logs/DiagnosticReports 2>/dev/null | head -12
date -u +%T
