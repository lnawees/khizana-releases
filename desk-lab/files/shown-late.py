# a trial: the window is shown only once it stands where it was left (the size kept from the last time is then the one it was first shown with)
import sys, pathlib
p = pathlib.Path(sys.argv[1]) / 'app/src-tauri/src/mac.rs'
s = p.read_text()
def one(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)
one('.hidden_title(true).allow_link_preview(false)', '.hidden_title(true).visible(false).allow_link_preview(false)')
one('    in_sight(ns, main);\n', '    in_sight(ns, main);\n    let _ = w.show();\n')
p.write_text(s)
