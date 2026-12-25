# The words an iPhone's side says of a finger from the edge while it is being put right (into the system's log).
import sys
p = sys.argv[1]
s = open(p).read()
def put(after, line):
    global s
    assert after in s, after
    s = s.replace(after, after + '\n    NSLog("KZE ' + line + '")', 1)
put('  func gestureRecognizer(_ g: UIGestureRecognizer, shouldReceive touch: UITouch) -> Bool {', r'lands \(touch.location(in: g.view)) of \(String(describing: web?.frame)) chosen \(wordsChosen) noback \(noBack)')
put('  @objc private func edge(_ g: EdgeDraw) {', r'edge \(g.state.rawValue) far \(g.far) speed \(g.speed)')
put('  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {', r'began \(touches.count) state \(state.rawValue)')
put('  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent) {', r'moved \(touches.first!.location(in: view)) state \(state.rawValue)')
put('  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent) {', r'ended state \(state.rawValue)')
put('  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {', r'cancelled state \(state.rawValue)') if '  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {\n' in s else None
open(p, 'w').write(s)
