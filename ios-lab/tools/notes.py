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
put('  func gestureRecognizer(_ g: UIGestureRecognizer, shouldReceive touch: UITouch) -> Bool {', r'lands \(touch.location(in: g.view)) of \(String(describing: web?.frame)) chosen \(wordsChosen) noback \(noBack)')
put('  @objc private func edge(_ g: EdgeDraw) {', r'edge \(g.state.rawValue) far \(g.far) speed \(g.speed)')
put('  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {', r'began \(touches.count) state \(state.rawValue)')
put('  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent) {', r'moved \(touches.first!.location(in: view)) state \(state.rawValue)')
put('  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent) {', r'ended state \(state.rawValue)')
put('  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {', r'cancelled state \(state.rawValue)') if '  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {\n' in s else None
open(p, 'w').write(s)
