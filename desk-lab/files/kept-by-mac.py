# a trial: the window's place and size kept by the Mac's own way (NSWindow's autosave) in place of the plugin's, and the window shown once it stands there
import sys, pathlib
p = pathlib.Path(sys.argv[1]) / 'app/src-tauri/src/mac.rs'
s = p.read_text()
def one(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)
one('.hidden_title(true).allow_link_preview(false)', '.hidden_title(true).visible(false).allow_link_preview(false)')
one('    in_sight(ns, main);\n', '    let _ = ns.setFrameAutosaveName(&NSString::from_str("main"));\n    in_sight(ns, main);\n    let _ = w.show();\n')
p.write_text(s)
p = pathlib.Path(sys.argv[1]) / 'app/src-tauri/src/lib.rs'
s = p.read_text()
one('.with_denylist(&["print", "press"])', '.with_denylist(&["print", "press", "main"][..if cfg!(target_os = "macos") { 3 } else { 2 }])')
p.write_text(s)
