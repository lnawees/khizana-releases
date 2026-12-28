# The checkout under test (never the app's own repository) given an ear: ear.py <khizana's folder>
# The page asks by the app's own command, twice a second, whether a walk left it something to run (KZ_LAB/ask.json), and says what came of it.
import os, sys
root = sys.argv[1]
def put(name, a, b):
    p = os.path.join(root, *name.split('/')); s = open(p, encoding='utf-8').read(); assert s.count(a) == 1, (name, a, s.count(a))
    open(p, 'w', encoding='utf-8', newline='\n').write(s.replace(a, b))
head = 'pub fn call_net(cmd: &str, a: &Value) -> Option<Result<Value, String>> {\n'
put('core/src/api.rs', head, '''fn lab(a: &Value) -> Option<String> {
    let d = std::path::PathBuf::from(std::env::var_os("KZ_LAB")?);
    if let Some(out) = a.get("out").and_then(|o| o.as_str()) {
        std::fs::write(d.join("out.tmp"), out).ok()?;
        std::fs::rename(d.join("out.tmp"), d.join(format!("out-{}.json", a.get("id")?.as_i64()?))).ok()?;
        return None;
    }
    let s = std::fs::read_to_string(d.join("ask.json")).ok()?;
    std::fs::remove_file(d.join("ask.json")).ok()?;
    Some(s)
}
''' + head + '    if cmd == "lab" {\n        return Some(Ok(lab(a).map_or(Value::Null, Value::String)));\n    }\n')
put('app/ui/index.html', '<script type="module" src="js/app.js"></script>', '<script type="module" src="js/app.js"></script><script type="module" src="js/ear.js"></script>')
open(os.path.join(root, 'app', 'ui', 'js', 'ear.js'), 'w', encoding='utf-8', newline='\n').write('''import { api } from './api.js';
(async () => { for (;;) { // (not at the module's own level: the page's «load» would wait for it for ever)
  await new Promise((r) => { setTimeout(r, 400); });
  const got = await api('lab', {}).catch(() => null); if (!got) continue;
  const { id, code } = JSON.parse(got); let out;
  try { out = { ok: (await (0, eval)(`(async () => { ${code}\\n })()`)) ?? null }; } catch (e) { out = { err: `${e?.message || e} ${String(e?.stack || '').slice(0, 500)}` }; }
  await api('lab', { id, out: JSON.stringify(out) }).catch(() => {});
} })();
''')
