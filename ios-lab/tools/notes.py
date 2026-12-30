# The words an iPhone's side says of a finger from the edge while it is being put right (into the system's log).
import sys
p = sys.argv[1]
s = open(p).read()
which = sys.argv[2] if len(sys.argv) > 2 else '1'
def put(after, line):
    global s
    assert after in s, after
    s = s.replace(after, after + '\n    NSLog("KZE ' + line + '")', 1)
if which == 'size':
    # the page read again: the sizes of its place at each moment; `kzv` A = read again as soon as Khizana is seen, as before
    size = r'\(web?.bounds.width ?? 0)x\(web?.bounds.height ?? 0) of \(web?.window?.bounds.width ?? 0) state \(UIApplication.shared.applicationState.rawValue)'
    put('  private func readAgain(inUse: Bool) {', r'readAgain ended \(ended) inUse \(inUse) ' + size)
    put('    ended = true', r'ended ' + size)
    s = s.replace('    if !inUse, UIDevice', '    if !inUse, UserDefaults.standard.string(forKey: "kzv") != "A", UIDevice', 1)
    s = s.replace('    page.reload()', r'    NSLog("KZE reload ' + size + '")' + '\n    page.reload()', 1)
    s = s.replace('      let fits = abs(', r'      NSLog("KZE fit \(tries): the page \(String(describing: wide)) its place ' + size.replace('web?', 'page') + '")' + '\n      let fits = abs(', 1)
    s = s.replace('      let fits = abs(((wide as? Double) ?? 0) - Double(page.bounds.width)) < 2', '      let fits = abs(((wide as? Double) ?? 0) - Double(page.bounds.width)) < 2 || UserDefaults.standard.string(forKey: "kzv") == "A"', 1)
    assert s.count('KZE') == 4 and s.count('kzv') == 2, (s.count('KZE'), s.count('kzv'))
    open(p, 'w').write(s)
    sys.exit()
if which == 'touch':
    # every finger as the app itself hears of it: where it lands, on what, and what became of those who listen
    s = s.replace('  @objc public override func load(webview: WKWebView) {\n    guard web == nil else { return }\n', '  @objc public override func load(webview: WKWebView) {\n    guard web == nil else { return }\n    UIApplication.kzEars()\n', 1)
    s += r'''
extension UIApplication {
  static func kzEars() {
    guard let a = class_getInstanceMethod(UIApplication.self, #selector(UIApplication.sendEvent(_:))), let b = class_getInstanceMethod(UIApplication.self, #selector(UIApplication.kzSend(_:))) else { return }
    method_exchangeImplementations(a, b)
    for n in [UIResponder.keyboardWillChangeFrameNotification, UIResponder.keyboardDidChangeFrameNotification] {
      NotificationCenter.default.addObserver(forName: n, object: nil, queue: nil) { m in NSLog("KZE keyboard \(n.rawValue) \(String(describing: m.userInfo?[UIResponder.keyboardFrameEndUserInfoKey]))") }
    }
  }
  @objc func kzSend(_ e: UIEvent) {
    let named = { (x: Any?) -> String in x.map { String(describing: type(of: $0)) } ?? "none" }
    let all = e.type == .touches ? Array(e.allTouches ?? []) : []
    for t in all where t.phase != .moved && t.phase != .stationary {
      NSLog("KZE touch \(t.phase.rawValue) at \(t.location(in: nil)) window \(named(t.window)) view \(named(t.view))")
      if t.phase == .began {
        for sc in connectedScenes { for w in (sc as? UIWindowScene)?.windows ?? [] { NSLog("KZE   window \(named(w)) level \(w.windowLevel.rawValue) hidden \(w.isHidden) hit \(named(w.hitTest(t.location(in: w), with: e)))") } }
      }
    }
    if e.type != .touches { NSLog("KZE event \(e.type.rawValue) \(e.subtype.rawValue)") }
    kzSend(e)
    for t in all where t.phase != .moved && t.phase != .stationary {
      NSLog("KZE   heard by \((t.gestureRecognizers ?? []).map { "\(named($0)):\($0.state.rawValue)" }.joined(separator: " "))")
    }
  }
}
'''
    assert 'kzEars()' in s.split('extension UIApplication')[0]
    if 'import ObjectiveC' not in s: s = 'import ObjectiveC\n' + s
    open(p, 'w').write(s)
    sys.exit()
put('  func gestureRecognizer(_ g: UIGestureRecognizer, shouldReceive touch: UITouch) -> Bool {', r'lands \(touch.location(in: g.view)) of \(String(describing: web?.frame)) chosen \(wordsChosen) noback \(noBack)')
put('  @objc private func edge(_ g: EdgeDraw) {', r'edge \(g.state.rawValue) far \(g.far) speed \(g.speed)')
put('  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {', r'began \(touches.count) state \(state.rawValue)')
put('  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent) {', r'moved \(touches.first!.location(in: view)) state \(state.rawValue)')
put('  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent) {', r'ended state \(state.rawValue)')
put('  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {', r'cancelled state \(state.rawValue)') if '  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {\n' in s else None
open(p, 'w').write(s)
